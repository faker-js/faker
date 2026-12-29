import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeCommerceProductName } from '../../../src/modules/commerce/product-name';
import { testsFor } from '../../support/tests-for';

testsFor(fakeCommerceProductName, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random values from product arrays', () => {
      const actual = fakeCommerceProductName(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual.split(' ').length).toBeGreaterThanOrEqual(3);

      const parts = actual.split(' ');

      expect(fakerCore.locale.commerce.product_name.adjective).toContain(
        parts[0]
      );
      expect(fakerCore.locale.commerce.product_name.material).toContain(
        parts[1]
      );
      expect(fakerCore.locale.commerce.product_name.product).toContain(
        parts[2]
      );
    });
  },
});
