import { it } from 'vitest';
import { fakeImageUrlPicsumPhotos } from '../../../src/modules/image/url-picsum-photos';
import { testsFor } from '../../support/tests-for';
import { expectValidUrl } from './_image-test-utils';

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

      expectValidUrl(
        actual,
        /^https:\/\/picsum\.photos\/seed\/[0-9a-zA-Z]+\/\d+\/\d+(\?(grayscale&?)?(blur=\d+)?)?$/
      );
    });
  },
});
