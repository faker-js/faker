/*
 * Integration tests for the image methods ensuring that the returned urls work.
 */
import https from 'node:https';
import { describe, expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import {
  fakeImageAvatar,
  fakeImageAvatarGitHub,
  fakeImagePersonPortrait,
  fakeImageUrl,
  fakeImageUrlLoremFlickr,
  fakeImageUrlPicsumPhotos,
} from '../../../src/modules/image';

/**
 * Checks that the given address is a working https address.
 *
 * An address is considered working, if it:
 *
 * - is a string
 * - starts with https
 * - is a proper url
 * - returns a http-200 (after redirects)
 *
 * There is a separate unit test file for checking if the returned URL matches the expectations (domain, parameters, etc.).
 *
 * @param address The address to check.
 */
async function assertWorkingUrl(address: string): Promise<void> {
  expect(address).toBeTypeOf('string');
  expect(address).toStartWith('https://');
  expect(() => new URL(address)).not.toThrow();

  await expect(
    new Promise((resolve, reject) => {
      https
        .get(address, ({ statusCode, headers: { location } }) => {
          if (statusCode == null) {
            reject(new Error(`No StatusCode, expected 200 for '${address}'`));
          } else if (statusCode === 200) {
            resolve(true);
          } else if (location && statusCode >= 300 && statusCode < 400) {
            // Run inside a promise to catch any async errors
            Promise.resolve()
              .then(() => assertWorkingUrl(new URL(location, address).href))
              .then(() => resolve(true))
              .catch((error: unknown) => {
                reject(
                  new Error(`Failed to resolve redirect to '${location}'`, {
                    cause: error,
                  })
                );
              });
          } else {
            reject(
              new Error(
                `Bad StatusCode ${statusCode} expected 200 for '${address}'`
              )
            );
          }
        })
        .on('error', (error: unknown) => {
          reject(new Error(`Failed to get '${address}'`, { cause: error }));
        });
    })
  ).resolves.toBe(true);
}

const fakerCore = createFakerCore();

describe('image', () => {
  describe('avatar', () => {
    it('should return a random avatar url', async () => {
      const actual = fakeImageAvatar(fakerCore);

      await assertWorkingUrl(actual);
    });
  });

  describe('avatarGitHub', () => {
    it('should return a random avatar url from GitHub', async () => {
      const actual = fakeImageAvatarGitHub(fakerCore);

      await assertWorkingUrl(actual);
    });
  });

  describe('personPortrait', () => {
    it('should return a random asset url', async () => {
      const actual = fakeImagePersonPortrait(fakerCore);

      await assertWorkingUrl(actual);
    });
  });

  describe('url', () => {
    it('should return a random image url', async () => {
      const actual = fakeImageUrl(fakerCore);

      await assertWorkingUrl(actual);
    });

    it('should return a random image url with a width', async () => {
      const actual = fakeImageUrl(fakerCore, { width: 100 });

      await assertWorkingUrl(actual);
    });

    it('should return a random image url with a height', async () => {
      const actual = fakeImageUrl(fakerCore, { height: 100 });

      await assertWorkingUrl(actual);
    });

    it('should return a random image url with a width and height', async () => {
      const actual = fakeImageUrl(fakerCore, { width: 128, height: 64 });

      await assertWorkingUrl(actual);
    });
  });

  // TODO @ST-DDT 2026-12-16: Remove fakeImageUrlLoremFlickr along with this test for v11
  // oxlint-disable-next-line vitest/no-disabled-tests -- Fails every time - method deprecated for removal
  describe.skip('urlLoremFlickr', () => {
    it('should return a random image url from LoremFlickr', async () => {
      const actual = fakeImageUrlLoremFlickr(fakerCore);

      await assertWorkingUrl(actual);
    });
  });

  describe('urlPicsumPhotos', () => {
    it('should return a random image url from PicsumPhotos', async () => {
      const actual = fakeImageUrlPicsumPhotos(fakerCore);

      await assertWorkingUrl(actual);
    });
  });
});
