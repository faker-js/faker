import { expect, it } from 'vitest';
import { fakeFoodDish } from '../../../src/modules/food/dish';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFoodDish, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it(`should be a capitalized string`, () => {
      const actual = fakeFoodDish(fakerCore);
      expect(actual[0]).toBe(actual[0].toUpperCase());
    });
  },
});
