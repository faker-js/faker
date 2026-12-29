import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeFoodEthnicCategory } from '../../../src/modules/food/ethnic-category';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFoodEthnicCategory, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it(`should return random value from ethnic_category array`, () => {
      const actual = fakeFoodEthnicCategory(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.food.ethnic_category).toContain(actual);
    });
  },
});
