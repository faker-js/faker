import { isURL } from 'validator';
import { expect, it } from 'vitest';
import { fakeInternetUrl } from '../../../src/modules/internet/url';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetUrl, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with slash appended', { appendSlash: true })
      .capture('without slash appended and with http protocol', {
        appendSlash: false,
        protocol: 'http',
      });
  },
  seeded: (fakerCore) => {
    it('should return a valid url', () => {
      const url = fakeInternetUrl(fakerCore);

      expect(url).toBeTruthy();
      expect(url).toBeTypeOf('string');
      expect(url).toSatisfy(isURL);
    });

    it('should return a valid url with slash appended at the end', () => {
      const url = fakeInternetUrl(fakerCore, { appendSlash: true });

      expect(url).toBeTruthy();
      expect(url).toBeTypeOf('string');
      expect(url).toSatisfy(isURL);
      expect(url.endsWith('/')).toBeTruthy();
    });

    it('should return a valid url with given protocol', () => {
      const url = fakeInternetUrl(fakerCore, { protocol: 'http' });

      expect(url).toBeTruthy();
      expect(url).toBeTypeOf('string');
      expect(url).toSatisfy(isURL);
    });
  },
});
