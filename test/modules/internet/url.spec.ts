import { isURL } from 'validator';
import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeInternetUrl } from '../../../src/modules/internet/url';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetUrl, {
  fakerOptions: { locale: en },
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
      const actual = fakeInternetUrl(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isURL);
    });

    it('should return a valid url with slash appended at the end', () => {
      const actual = fakeInternetUrl(fakerCore, { appendSlash: true });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isURL);
      expect(actual.endsWith('/')).toBeTruthy();
    });

    it('should return a valid url with given protocol', () => {
      const actual = fakeInternetUrl(fakerCore, { protocol: 'http' });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isURL);
    });
  },
});
