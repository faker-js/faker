import { expect, it } from 'vitest';
import { fakeNumberInt } from '../../../src/modules/number/int';
import { fakeStringSymbol } from '../../../src/modules/string/symbol';
import { testsFor } from '../../support/tests-for';

testsFor(fakeStringSymbol, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .captureRepeated('with length parameter', 5, 5)
      .capture('with length range', { min: 10, max: 20 });
  },
  seeded: (fakerCore) => {
    it('should return a value of type string with default length of 1', () => {
      const actual = fakeStringSymbol(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual).toHaveLength(1);
    });

    it('should return an empty string when length is negative', () => {
      const actual = fakeStringSymbol(
        fakerCore,
        fakeNumberInt(fakerCore, { min: -1000, max: -1 })
      );

      expect(actual).toBe('');
      expect(actual).toHaveLength(0);
    });

    it('should return string of designated length', () => {
      const length = 87;
      const actual = fakeStringSymbol(fakerCore, length);

      expect(actual).toHaveLength(length);
    });

    it('should return string with a length within a given range', () => {
      const actual = fakeStringSymbol(fakerCore, { min: 10, max: 20 });

      expect(actual.length).toBeGreaterThanOrEqual(10);
      expect(actual.length).toBeLessThanOrEqual(20);
    });
  },
});
