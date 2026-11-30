import { expect, it } from 'vitest';
import { fakeImageAvatarGitHub } from '../../../src/modules/image/avatar-git-hub';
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

testsFor(fakeImageAvatarGitHub, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random avatar url from GitHub', () => {
      const actual = fakeImageAvatarGitHub(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual).toMatch(
        /^https:\/\/avatars\.githubusercontent\.com\/u\/\d+$/
      );
      assertValidUrl(actual);
    });
  },
});
