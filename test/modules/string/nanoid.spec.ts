import { expect, it } from 'vitest';
import { fakeStringNanoid } from '../../../src/modules/string/nanoid';
import { testsFor } from '../../support/tests-for';

testsFor(fakeStringNanoid, {
  snapshots: (registry) => {
    registry
      .captureRepeated('noArgs', 5)
      .capture('with length parameter', 30)
      .capture('with length range', { min: 13, max: 37 });
  },
  seeded: (fakerCore) => {
    it('generates a valid Nano ID', () => {
      const actual = fakeStringNanoid(fakerCore);

      expect(actual).toMatch(/^[0-9a-zA-Z_-]+$/);
    });

    it('should have a default length of 21', () => {
      const actual = fakeStringNanoid(fakerCore);

      expect(actual).toHaveLength(21);
    });

    it('should return an empty string when length is negative', () => {
      const actual = fakeStringNanoid(fakerCore, -1);

      expect(actual).toBe('');
    });

    it('should return string with a length within a given range', () => {
      const actual = fakeStringNanoid(fakerCore, { min: 13, max: 37 });

      expect(actual.length).toBeGreaterThanOrEqual(13);
      expect(actual.length).toBeLessThanOrEqual(37);
    });
  },
});
