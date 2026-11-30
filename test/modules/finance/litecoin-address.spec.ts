import { expect, it } from 'vitest';
import { fakeFinanceLitecoinAddress } from '../../../src/modules/finance/litecoin-address';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFinanceLitecoinAddress, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a valid litecoin address', () => {
      const actual = fakeFinanceLitecoinAddress(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual).toMatch(/^[LM3][1-9a-km-zA-HJ-NP-Z]{25,32}$/);
    });
  },
});
