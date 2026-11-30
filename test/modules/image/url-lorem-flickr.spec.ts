import { expect, it } from 'vitest';
import { fakeImageUrlLoremFlickr } from '../../../src/modules/image/url-lorem-flickr';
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

testsFor(fakeImageUrlLoremFlickr, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with width', { width: 128 })
      .capture('with height', { height: 128 })
      .capture('with width and height', { width: 128, height: 128 })
      .capture('with category', { category: 'cats' })
      .capture('with all options', {
        width: 128,
        height: 128,
        category: 'cats',
      });
  },
  seeded: (fakerCore) => {
    it('should return a random image url from LoremFlickr', () => {
      const actual = fakeImageUrlLoremFlickr(fakerCore);

      assertValidUrl(actual);
      expect(actual).toMatch(
        /^https:\/\/loremflickr\.com\/\d+\/\d+\?lock=\d+$/
      );
    });
  },
});
