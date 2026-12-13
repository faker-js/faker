import { describe, expect, it } from 'vitest';
import { fakeColorColorByCSSColorSpace } from '../../../src/modules/color/color-by-csscolor-space';
import { testsFor } from '../../support/tests-for';

testsFor(fakeColorColorByCSSColorSpace, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random color for a CSS color space in decimal format', () => {
      const actual = fakeColorColorByCSSColorSpace(fakerCore);

      expect(actual).toHaveLength(3);
      for (const value of actual) {
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(1);
      }
    });

    describe(`colorByCSSColorSpace({ format: 'decimal' })`, () => {
      it('should return a random color for a CSS color space in decimal format', () => {
        const actual = fakeColorColorByCSSColorSpace(fakerCore, {
          format: 'decimal',
        });

        expect(actual).toHaveLength(3);
        for (const value of actual) {
          expect(value).toBeGreaterThanOrEqual(0);
          expect(value).toBeLessThanOrEqual(1);
        }
      });
    });

    describe(`colorByCSSColorSpace({ format: 'css' })`, () => {
      it('should return a random color for a CSS color space in css format', () => {
        const actual = fakeColorColorByCSSColorSpace(fakerCore, {
          format: 'css',
          space: 'prophoto-rgb',
        });

        expect(actual).toMatch(
          /^color\(prophoto-rgb \d*\.?\d* \d*\.?\d* \d*\.?\d*\)$/
        );
      });
    });

    describe(`colorByCSSColorSpace({ format: 'binary' })`, () => {
      it('should return a random color for a CSS color space in binary format', () => {
        const actual = fakeColorColorByCSSColorSpace(fakerCore, {
          format: 'binary',
        });

        expect(actual).toMatch(/^[01]{8,32} [01]{8,32} [01]{8,32}$/);
      });
    });
  },
});
