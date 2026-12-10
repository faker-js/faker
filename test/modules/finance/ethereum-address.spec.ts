import { expect, it } from 'vitest';
import { fakeFinanceEthereumAddress } from '../../../src/modules/finance/ethereum-address';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFinanceEthereumAddress, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a valid ethereum address', () => {
      const actual = fakeFinanceEthereumAddress(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual).toMatch(/^0x[0-9a-f]{40}$/);
    });
  },
});
