import { expect, it } from 'vitest';
import { fakeImageUrl } from '../../../src/modules/image/url';
import { testsFor } from '../../support/tests-for';
import { expectValidUrl } from './_image-test-utils';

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

      expectValidUrl(actual);
    });

    it('should return a random image url with a width', () => {
      const width = 100;
      const actual = fakeImageUrl(fakerCore, { width });

      expectValidUrl(actual);
      expect(actual).include(`${width}`);
    });

    it('should return a random image url with a height', () => {
      const height = 100;
      const actual = fakeImageUrl(fakerCore, { height });

      expectValidUrl(actual);
      expect(actual).include(`${height}`);
    });

    it('should return a random image url with a width and height', () => {
      const width = 128;
      const height = 64;
      const actual = fakeImageUrl(fakerCore, { width, height });

      expectValidUrl(actual);
      expect(actual).include(`${width}`);
      expect(actual).include(`${height}`);
    });
  },
});
