import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeFinanceCreditCardIssuer } from '../../../src/modules/finance/credit-card-issuer';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFinanceCreditCardIssuer, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a string', () => {
      const actual = fakeFinanceCreditCardIssuer(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(Object.keys(fakerCore.locale.finance.credit_card)).toContain(
        actual
      );
    });
  },
});
