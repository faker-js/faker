import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeFoodVegetable } from '../../../src/modules/food/vegetable';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFoodVegetable, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it(`should return random value from vegetable array`, () => {
      const actual = fakeFoodVegetable(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.food.vegetable).toContain(actual);
    });
  },
});
