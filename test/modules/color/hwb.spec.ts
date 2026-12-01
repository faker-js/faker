import { describe, expect, it } from 'vitest';
import { fakeColorHwb } from '../../../src/modules/color/hwb';
import { testsFor } from '../../support/tests-for';

testsFor(fakeColorHwb, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random hwb color in decimal format', () => {
      const actual = fakeColorHwb(fakerCore);

      expect(actual).toHaveLength(3);
      expect(actual[0]).toBeGreaterThanOrEqual(0);
      expect(actual[0]).toBeLessThanOrEqual(360);
      for (const value of actual.slice(1)) {
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(1);
      }
    });

    describe(`hwb({ format: 'decimal' })`, () => {
      it('should return a random hwb color in decimal format', () => {
        const actual = fakeColorHwb(fakerCore);

        expect(actual).toHaveLength(3);
        expect(actual[0]).toBeGreaterThanOrEqual(0);
        expect(actual[0]).toBeLessThanOrEqual(360);
        for (const value of actual.slice(1)) {
          expect(value).toBeGreaterThanOrEqual(0);
          expect(value).toBeLessThanOrEqual(1);
        }
      });
    });

    describe(`hwb({ format: 'css' })`, () => {
      it('should return a random hwb color in css format', () => {
        const actual = fakeColorHwb(fakerCore, { format: 'css' });

        expect(actual).toMatch(/^hwb\([0-9]{1,3} [0-9]{1,3}% [0-9]{1,3}%\)$/);
      });
    });

    describe(`hwb({ format: 'binary' })`, () => {
      it('should return a random hwb color in binary format', () => {
        const actual = fakeColorHwb(fakerCore, { format: 'binary' });

        expect(actual).toMatch(/^[01]{8,32} [01]{8,32} [01]{8,32}$/);
      });
    });
  },
});
