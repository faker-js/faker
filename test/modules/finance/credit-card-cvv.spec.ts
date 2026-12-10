import { expect, it } from 'vitest';
import { fakeFinanceCreditCardCVV } from '../../../src/modules/finance/credit-card-cvv';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFinanceCreditCardCVV, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a valid credit card CVV', () => {
      const actual = fakeFinanceCreditCardCVV(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual).toMatch(/\d{3}/);
      expect(actual).toHaveLength(3);
    });
  },
});
