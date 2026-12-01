import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeCommerceProductAdjective } from '../../../src/modules/commerce/product-adjective';
import { testsFor } from '../../support/tests-for';

testsFor(fakeCommerceProductAdjective, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from product adjective array', () => {
      const actual = fakeCommerceProductAdjective(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.commerce.product_name.adjective).toContain(
        actual
      );
    });
  },
});
