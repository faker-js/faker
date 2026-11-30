import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeFoodAdjective } from '../../../src/modules/food/adjective';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFoodAdjective, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it(`should return random value from adjective array`, () => {
      const actual = fakeFoodAdjective(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.food.adjective).toContain(actual);
    });
  },
});
