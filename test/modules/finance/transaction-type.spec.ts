import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeFinanceTransactionType } from '../../../src/modules/finance/transaction-type';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFinanceTransactionType, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a string', () => {
      const actual = fakeFinanceTransactionType(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.finance.transaction_type).toContain(actual);
    });
  },
});
