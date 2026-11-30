import { expect, it } from 'vitest';
import { fakeImageAvatar } from '../../../src/modules/image/avatar';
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

testsFor(fakeImageAvatar, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random avatar url', () => {
      const actual = fakeImageAvatar(fakerCore);

      assertValidUrl(actual);
    });
  },
});
