import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeFinanceTransactionDescription } from '../../../src/modules/finance/transaction-description';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFinanceTransactionDescription, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a string', () => {
      const actual = fakeFinanceTransactionDescription(fakerCore);

      expect(actual).toBeTypeOf('string');
    });
  },
});
