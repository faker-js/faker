import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeFinanceCurrency } from '../../../src/modules/finance/currency';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFinanceCurrency, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a valid currency object', () => {
      const actual = fakeFinanceCurrency(fakerCore);

      expect(actual.code).toBeTypeOf('string');
      expect(actual.code).toMatch(/^[A-Z]{3}$/);
      expect(actual.name).toBeTypeOf('string');
      expect(actual.symbol).toBeTypeOf('string');
      expect(actual.numericCode).toBeTypeOf('string');
    });
  },
});
