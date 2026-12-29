import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeFinanceCurrencyCode } from '../../../src/modules/finance/currency-code';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFinanceCurrencyCode, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a valid three letter currency code', () => {
      const actual = fakeFinanceCurrencyCode(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual).toMatch(/^[A-Z]{3}$/);
    });
  },
});
