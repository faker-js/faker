import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeCommerceProduct } from '../../../src/modules/commerce/product';
import { testsFor } from '../../support/tests-for';

testsFor(fakeCommerceProduct, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from product array', () => {
      const actual = fakeCommerceProduct(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.commerce.product_name.product).toContain(actual);
    });
  },
});
