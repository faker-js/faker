import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeFoodIngredient } from '../../../src/modules/food/ingredient';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFoodIngredient, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it(`should return random value from ingredient array`, () => {
      const actual = fakeFoodIngredient(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.food.ingredient).toContain(actual);
    });
  },
});
