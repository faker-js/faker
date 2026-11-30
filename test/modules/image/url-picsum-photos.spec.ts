import { expect, it } from 'vitest';
import { fakeImageUrlPicsumPhotos } from '../../../src/modules/image/url-picsum-photos';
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

testsFor(fakeImageUrlPicsumPhotos, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with width', { width: 128 })
      .capture('with height', { height: 128 })
      .capture('with width and height', { width: 128, height: 128 })
      .capture('with blur', { blur: 6 })
      .capture('with blur and grayscale', { blur: 3, grayscale: true })
      .capture('with all options', {
        width: 128,
        height: 128,
        blur: 4,
        grayscale: true,
      });
  },
  seeded: (fakerCore) => {
    it('should return a random image url from PicsumPhotos', () => {
      const actual = fakeImageUrlPicsumPhotos(fakerCore);

      assertValidUrl(actual);
      expect(actual).toMatch(
        /^https:\/\/picsum\.photos\/seed\/[0-9a-zA-Z]+\/\d+\/\d+(\?(grayscale&?)?(blur=\d+)?)?$/
      );
    });
  },
});
