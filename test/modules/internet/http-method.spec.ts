import { expect, it } from 'vitest';
import { fakeInternetHttpMethod } from '../../../src/modules/internet/http-method';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetHttpMethod, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    const httpMethods = [
      'GET',
      'POST',
      'PUT',
      'DELETE',
      'PATCH',
      'HEAD',
      'OPTIONS',
    ];

    it('should return a valid http method', () => {
      const httpMethod = fakeInternetHttpMethod(fakerCore);

      expect(httpMethod).toBeTruthy();
      expect(httpMethod).toBeTypeOf('string');
      expect(httpMethods).toContain(httpMethod);
    });
  },
});
