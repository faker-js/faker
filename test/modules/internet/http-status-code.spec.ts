import { expect, it } from 'vitest';
import base from '../../../src/locales/base';
import { fakeInternetHttpStatusCode } from '../../../src/modules/internet/http-status-code';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetHttpStatusCode, {
  fakerOptions: { locale: base },
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with options', { types: ['clientError'] });
  },
  seeded: (fakerCore) => {
    it('should return a random HTTP status code', () => {
      const actual = fakeInternetHttpStatusCode(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('number');
      expect(actual).toBeLessThanOrEqual(600);
    });

    it('should return a correct status code for multiple classes', () => {
      const actual = fakeInternetHttpStatusCode(fakerCore, {
        types: ['informational', 'success', 'redirection'],
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('number');
      expect(actual).toBeGreaterThanOrEqual(100);
      expect(actual).toBeLessThan(400);
    });

    it('should return a correct status code for a single class', () => {
      const actual = fakeInternetHttpStatusCode(fakerCore, {
        types: ['serverError'],
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('number');
      expect(actual).toBeGreaterThanOrEqual(500);
      expect(actual).toBeLessThan(600);
    });
  },
});
