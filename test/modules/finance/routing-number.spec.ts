import { isAbaRouting } from 'validator';
import { expect, it } from 'vitest';
import base from '../../../src/locales/base';
import { fakeFinanceRoutingNumber } from '../../../src/modules/finance/routing-number';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFinanceRoutingNumber, {
  fakerOptions: { locale: base },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a valid ABA routing number', () => {
      const actual = fakeFinanceRoutingNumber(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isAbaRouting);
    });

    it('should correspond to a valid federal reserve district', () => {
      const actual = fakeFinanceRoutingNumber(fakerCore);

      const firstTwoDigits = actual.substring(0, 2);
      const federalReserveDistrict = Number.parseInt(firstTwoDigits);

      expect(federalReserveDistrict).toBeTypeOf('number');
      expect(federalReserveDistrict).toBeGreaterThan(0);
      expect(federalReserveDistrict).toBeLessThanOrEqual(12);
    });
  },
});
