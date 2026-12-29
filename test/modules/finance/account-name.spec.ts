import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeFinanceAccountName } from '../../../src/modules/finance/account-name';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFinanceAccountName, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a string', () => {
      const actual = fakeFinanceAccountName(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
    });
  },
});
