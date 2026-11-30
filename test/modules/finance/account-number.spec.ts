import { expect, it } from 'vitest';
import { fakeFinanceAccountNumber } from '../../../src/modules/finance/account-number';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFinanceAccountNumber, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with length', 10)
      .capture('with length option', { length: 10 });
  },
  seeded: (fakerCore) => {
    it('should supply a default length', () => {
      const actual = fakeFinanceAccountNumber(fakerCore);

      expect(actual).toBeTruthy();
      expect(
        actual,
        'The length of the account number should be 8 characters long'
      ).toHaveLength(8);
    });

    it('should have same length as given length number', () => {
      const actual = fakeFinanceAccountNumber(fakerCore, 16);

      expect(actual).toBeTruthy();
      expect(
        actual,
        'The length of the account number should match the given number'
      ).toHaveLength(16);
    });

    it('should have same length as given length object', () => {
      const actual = fakeFinanceAccountNumber(fakerCore, { length: 12 });

      expect(actual).toBeTruthy();
      expect(
        actual,
        'The length of the account number should match the given number'
      ).toHaveLength(12);
    });
  },
});
