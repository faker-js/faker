import { expect, it } from 'vitest';
import { ibanLib } from '../../../src/modules/finance/_iban-lib';
import { fakeFinanceBic } from '../../../src/modules/finance/bic';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFinanceBic, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with branch code', { includeBranchCode: true });
  },
  seeded: (fakerCore) => {
    it('should return a BIC number', () => {
      const actual = fakeFinanceBic(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual).toMatch(/^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/);
      expect(ibanLib.iso3166).toContain(actual.substring(4, 6));
    });

    it('should return a BIC number with branch code', () => {
      const actual = fakeFinanceBic(fakerCore, { includeBranchCode: true });

      expect(actual).toBeTypeOf('string');
      expect(actual).toMatch(/^[A-Z]{6}[A-Z0-9]{2}[A-Z0-9]{3}$/);
      expect(ibanLib.iso3166).toContain(actual.substring(4, 6));
    });
  },
});
