import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeFinanceCurrencyNumericCode } from '../../../src/modules/finance/currency-numeric-code';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFinanceCurrencyNumericCode, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a string with length of 3', () => {
      const actual = fakeFinanceCurrencyNumericCode(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual).toMatch(/^\d{3}$/);
    });
  },
});
