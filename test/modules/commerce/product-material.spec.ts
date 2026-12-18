import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeCommerceProductMaterial } from '../../../src/modules/commerce/product-material';
import { testsFor } from '../../support/tests-for';

testsFor(fakeCommerceProductMaterial, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from product material array', () => {
      const actual = fakeCommerceProductMaterial(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.commerce.product_name.material).toContain(actual);
    });
  },
});
