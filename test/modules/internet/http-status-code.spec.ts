import { expect, it } from 'vitest';
import { fakeInternetHttpStatusCode } from '../../../src/modules/internet/http-status-code';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetHttpStatusCode, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with options', { types: ['clientError'] });
  },
  seeded: (fakerCore) => {
    it('should return a random HTTP status code', () => {
      const httpStatusCode = fakeInternetHttpStatusCode(fakerCore);

      expect(httpStatusCode).toBeTruthy();
      expect(httpStatusCode).toBeTypeOf('number');
      expect(httpStatusCode).toBeLessThanOrEqual(600);
    });

    it('should return a correct status code for multiple classes', () => {
      const httpStatusCode = fakeInternetHttpStatusCode(fakerCore, {
        types: ['informational', 'success', 'redirection'],
      });

      expect(httpStatusCode).toBeTruthy();
      expect(httpStatusCode).toBeTypeOf('number');
      expect(httpStatusCode).toBeGreaterThanOrEqual(100);
      expect(httpStatusCode).toBeLessThan(400);
    });

    it('should return a correct status code for a single class', () => {
      const httpStatusCode = fakeInternetHttpStatusCode(fakerCore, {
        types: ['serverError'],
      });

      expect(httpStatusCode).toBeTruthy();
      expect(httpStatusCode).toBeTypeOf('number');
      expect(httpStatusCode).toBeGreaterThanOrEqual(500);
      expect(httpStatusCode).toBeLessThan(600);
    });
  },
});
