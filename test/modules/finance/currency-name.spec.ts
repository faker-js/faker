import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeFinanceCurrencyName } from '../../../src/modules/finance/currency-name';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFinanceCurrencyName, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a string', () => {
      const actual = fakeFinanceCurrencyName(fakerCore);

      expect(actual).toBeTypeOf('string');
    });
  },
});
