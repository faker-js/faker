import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeFoodFruit } from '../../../src/modules/food/fruit';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFoodFruit, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it(`should return random value from fruit array`, () => {
      const actual = fakeFoodFruit(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.food.fruit).toContain(actual);
    });
  },
});
