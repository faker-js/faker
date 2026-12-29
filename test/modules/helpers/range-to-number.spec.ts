import { expect, it } from 'vitest';
import { fakeHelpersRangeToNumber } from '../../../src/modules/helpers/range-to-number';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHelpersRangeToNumber, {
  snapshots: (registry) => {
    registry
      .capture('with number', 5)
      .capture('with range', { min: 1, max: 10 });
  },
  seeded: (fakerCore) => {
    it('should return a number', () => {
      expect(fakeHelpersRangeToNumber(fakerCore, 1)).toBe(1);
    });

    it('should return a number in a range', () => {
      const actual = fakeHelpersRangeToNumber(fakerCore, { min: 1, max: 10 });

      expect(actual).toBeGreaterThanOrEqual(1);
      expect(actual).toBeLessThanOrEqual(10);
    });
  },
});
