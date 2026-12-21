import isDataURI from 'validator/lib/isDataURI';
import { expect, it } from 'vitest';
import { fakeImageDataUri } from '../../../src/modules/image/data-uri';
import { testsFor } from '../../support/tests-for';

testsFor(fakeImageDataUri, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with width', { width: 128 })
      .capture('with height', { height: 128 })
      .capture('with width and height', { width: 128, height: 128 })
      .capture('with color', { color: 'blue' })
      .capture('with type', { type: 'svg-base64' })
      .capture('with all options+base64', {
        width: 2,
        height: 1337,
        color: '#643218',
        type: 'svg-base64',
      })
      .capture('with all options+uri', {
        width: 42,
        height: 314,
        color: 'red',
        type: 'svg-uri',
      });
  },
  seeded: (fakerCore) => {
    it('should return an image data uri', () => {
      const actual = fakeImageDataUri(fakerCore);

      expect(actual).toMatch(/^data:image\/svg\+xml;/);
      expect(actual).toSatisfy(isDataURI);
    });

    it('should return an uri-encoded image data uri', () => {
      const actual = fakeImageDataUri(fakerCore, { type: 'svg-uri' });

      expect(actual).toMatch(/^data:image\/svg\+xml;charset=UTF-8,/);
      expect(actual).toSatisfy(isDataURI);
    });

    it('should return a base64 image data uri', () => {
      const actual = fakeImageDataUri(fakerCore, { type: 'svg-base64' });

      expect(actual).toMatch(/^data:image\/svg\+xml;base64,/);
      expect(actual).toSatisfy(isDataURI);
    });

    it('should return an image data uri with fixed size', () => {
      const actual = fakeImageDataUri(fakerCore, {
        width: 200,
        height: 300,
        type: 'svg-uri', // required for the regex check
      });

      expect(actual).toMatch(/^data:image\/svg\+xml;charset=UTF-8,/);
      expect(actual).toMatch(/width%3D%22200%22%20height%3D%22300/);
      expect(actual).toSatisfy(isDataURI);
    });

    it('should return an image data uri with a fixed background color', () => {
      const actual = fakeImageDataUri(fakerCore, {
        color: 'red',
        type: 'svg-uri', // required for the regex check
      });

      expect(actual).toMatch(/^data:image\/svg\+xml;charset=UTF-8,/);
      expect(actual).toMatch(/fill%3D%22red/);
      expect(actual).toSatisfy(isDataURI);
    });
  },
});
