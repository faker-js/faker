import { expect, it } from 'vitest';
import { fakeCommerceProductDescription } from '../../../src/modules/commerce/product-description';
import { testsFor } from '../../support/tests-for';

testsFor(fakeCommerceProductDescription, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a product description string', () => {
      const actual = fakeCommerceProductDescription(fakerCore);
      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
    });
  },
});
