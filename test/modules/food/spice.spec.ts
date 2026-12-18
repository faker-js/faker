import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeFoodSpice } from '../../../src/modules/food/spice';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFoodSpice, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it(`should return random value from spice array`, () => {
      const actual = fakeFoodSpice(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.food.spice).toContain(actual);
    });
  },
});
