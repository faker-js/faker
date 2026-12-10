import { it } from 'vitest';
import { fakeImageUrlLoremFlickr } from '../../../src/modules/image/url-lorem-flickr';
import { testsFor } from '../../support/tests-for';
import { expectValidUrl } from './_image-test-utils';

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

      expectValidUrl(
        actual,
        /^https:\/\/loremflickr\.com\/\d+\/\d+\?lock=\d+$/
      );
    });
  },
});
