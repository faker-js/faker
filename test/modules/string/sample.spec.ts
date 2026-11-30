import { expect, it } from 'vitest';
import { fakeNumberInt } from '../../../src/modules/number/int';
import { fakeStringSample } from '../../../src/modules/string/sample';
import { testsFor } from '../../support/tests-for';

testsFor(fakeStringSample, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .captureRepeated('with length parameter', 5, 5)
      .capture('with length range', { min: 10, max: 20 });
  },
  seeded: (fakerCore) => {
    it('should generate a string value', () => {
      const actual = fakeStringSample(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual).toHaveLength(10);
    });

    it('should return empty string if negative length is passed', () => {
      const negativeValue = fakeNumberInt(fakerCore, { min: -1000, max: -1 });
      const actual = fakeStringSample(fakerCore, negativeValue);

      expect(actual).toBe('');
      expect(actual).toHaveLength(0);
    });

    it('should return string with a specific length', () => {
      const length = 1337;
      const actual = fakeStringSample(fakerCore, length);

      expect(actual).toBeTypeOf('string');
      expect(actual).toHaveLength(length);
    });

    it('should return a random amount of characters', () => {
      const actual = fakeStringSample(fakerCore, { min: 10, max: 20 });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');

      expect(actual.length).toBeGreaterThanOrEqual(10);
      expect(actual.length).toBeLessThanOrEqual(20);
    });
  },
});
