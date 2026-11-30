import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeFoodMeat } from '../../../src/modules/food/meat';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFoodMeat, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it(`should return random value from meat array`, () => {
      const actual = fakeFoodMeat(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.food.meat).toContain(actual);
    });
  },
});
