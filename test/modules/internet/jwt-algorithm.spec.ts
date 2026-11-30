import { expect, it } from 'vitest';
import base from '../../../src/locales/base';
import { fakeInternetJwtAlgorithm } from '../../../src/modules/internet/jwt-algorithm';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetJwtAlgorithm, {
  fakerOptions: { locale: base },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a valid JWT algorithm', () => {
      const actual = fakeInternetJwtAlgorithm(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.internet.jwt_algorithm).toContain(actual);
    });
  },
});
