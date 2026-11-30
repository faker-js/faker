import { expect, it } from 'vitest';
import { fakeImageUrl } from '../../../src/modules/image/url';
import { testsFor } from '../../support/tests-for';

/**
 * Checks that the given address is a valid https address.
 *
 * An address is considered valid, if it:
 *
 * - is a string
 * - starts with https
 * - is a proper url
 *
 * There is a separate integretation test file for checking if the address is reachable.
 *
 * @param address The address to check.
 */
function assertValidUrl(address: string): void {
  expect(address).toBeTypeOf('string');
  expect(address).toMatch(/^https:\/\//);
  expect(() => new URL(address)).not.toThrow();
}

testsFor(fakeImageUrl, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with width', { width: 128 })
      .capture('with height', { height: 128 })
      .capture('with width and height', { width: 128, height: 128 });
  },
  seeded: (fakerCore) => {
    it('should return a random image url', () => {
      const actual = fakeImageUrl(fakerCore);

      assertValidUrl(actual);
    });

    it('should return a random image url with a width', () => {
      const width = 100;
      const actual = fakeImageUrl(fakerCore, { width });

      assertValidUrl(actual);
      expect(actual).include(`${width}`);
    });

    it('should return a random image url with a height', () => {
      const height = 100;
      const actual = fakeImageUrl(fakerCore, { height });

      assertValidUrl(actual);
      expect(actual).include(`${height}`);
    });

    it('should return a random image url with a width and height', () => {
      const width = 128;
      const height = 64;
      const actual = fakeImageUrl(fakerCore, { width, height });

      assertValidUrl(actual);
      expect(actual).include(`${width}`);
      expect(actual).include(`${height}`);
    });
  },
});
