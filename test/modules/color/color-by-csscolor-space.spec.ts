import { describe, expect, expectTypeOf, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import type {
  ColorFormat,
  StringColorFormat,
} from '../../../src/modules/color/_types';
import { fakeColorColorByCSSColorSpace } from '../../../src/modules/color/color-by-csscolor-space';
import { testsFor } from '../../support/tests-for';

testsFor(fakeColorColorByCSSColorSpace, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random color for a CSS color space in decimal format', () => {
      const actual = fakeColorColorByCSSColorSpace(fakerCore);

      expectTypeOf(actual).toEqualTypeOf<number[]>();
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

        expectTypeOf(actual).toEqualTypeOf<number[]>();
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

        expectTypeOf(actual).toEqualTypeOf<string>();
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

        expectTypeOf(actual).toEqualTypeOf<string>();
        expect(actual).toMatch(/^[01]{8,32} [01]{8,32} [01]{8,32}$/);
      });
    });
  },
  manual: () => {
    it('should return number[] when options is empty', () => {
      const fakerCore = createFakerCore();

      const actualEmpty = fakeColorColorByCSSColorSpace(fakerCore, {});
      expect(actualEmpty).toSatisfy(Array.isArray);
      expectTypeOf(actualEmpty).toEqualTypeOf<number[]>();
    });

    it('should return string | number[] when format is a union', () => {
      const fakerCore = createFakerCore();
      const colorFormat = 'decimal' as ColorFormat;
      const maybeStringFormat = 'css' as StringColorFormat | undefined;

      const actualColorFormat = fakeColorColorByCSSColorSpace(fakerCore, {
        format: colorFormat,
      });
      expect(actualColorFormat).toSatisfy(Array.isArray);
      expectTypeOf(actualColorFormat).toEqualTypeOf<string | number[]>();

      const actualMaybeStringFormat = fakeColorColorByCSSColorSpace(fakerCore, {
        format: maybeStringFormat,
      });
      expect(actualMaybeStringFormat).toBeTypeOf('string');
      expectTypeOf(actualMaybeStringFormat).toEqualTypeOf<string | number[]>();
    });
  },
});
