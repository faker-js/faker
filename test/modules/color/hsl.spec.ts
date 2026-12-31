import { describe, expect, expectTypeOf, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import type {
  ColorFormat,
  StringColorFormat,
} from '../../../src/modules/color/_types';
import { fakeColorHsl } from '../../../src/modules/color/hsl';
import { testsFor } from '../../support/tests-for';

testsFor(fakeColorHsl, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random hsl color in decimal format', () => {
      const actual = fakeColorHsl(fakerCore);

      expectTypeOf(actual).toEqualTypeOf<number[]>();
      expect(actual).toHaveLength(3);
      expect(actual[0]).toBeGreaterThanOrEqual(0);
      expect(actual[0]).toBeLessThanOrEqual(360);
      for (const value of actual.slice(1)) {
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(1);
      }
    });

    describe(`hsl({ format: 'css' })`, () => {
      it('should return a random hsl color in css format', () => {
        const actual = fakeColorHsl(fakerCore, { format: 'css' });

        expectTypeOf(actual).toEqualTypeOf<string>();
        expect(actual).toMatch(
          /^hsl\([0-9]{1,3}deg [0-9]{1,3}% [0-9]{1,3}%\)$/
        );
      });
    });

    describe(`hsl({ format: 'css', includeAlpha: true })`, () => {
      it('should return a random hsl color in css format with an alpha value', () => {
        const actual = fakeColorHsl(fakerCore, {
          format: 'css',
          includeAlpha: true,
        });

        expectTypeOf(actual).toEqualTypeOf<string>();
        expect(actual).toMatch(
          /^hsl\([0-9]{1,3}deg [0-9]{1,3}% [0-9]{1,3}% \/ \d*\.?\d*\)$/
        );
      });

      it('should return the alpha as a value between 0 and 1, like rgba', () => {
        const actual = fakeColorHsl(fakerCore, {
          format: 'css',
          includeAlpha: true,
        });
        const alpha = Number.parseFloat(
          actual.split('/', 2)[1].replace(')', '').trim()
        );

        expect(alpha).toBeGreaterThanOrEqual(0);
        expect(alpha).toBeLessThanOrEqual(1);
      });
    });

    describe(`hsl({ format: 'binary' })`, () => {
      it('should return a random hsl color in binary format', () => {
        const actual = fakeColorHsl(fakerCore, { format: 'binary' });

        expectTypeOf(actual).toEqualTypeOf<string>();
        expect(actual).toMatch(/^[01]{8,32} [01]{8,32} [01]{8,32}$/);
      });
    });

    describe(`hsl({ format: 'binary', includeAlpha: true })`, () => {
      it('should return a random hsl color in binary format with an alpha value', () => {
        const actual = fakeColorHsl(fakerCore, {
          format: 'binary',
          includeAlpha: true,
        });

        expectTypeOf(actual).toEqualTypeOf<string>();
        expect(actual).toMatch(/^[01]{8,32} [01]{8,32} [01]{8,32} [01]{8,32}$/);
      });
    });
  },
  manual: () => {
    it('should return number[] when format is omitted or decimal', () => {
      const fakerCore = createFakerCore();

      const actualEmpty = fakeColorHsl(fakerCore, {});
      expect(actualEmpty).toSatisfy(Array.isArray);
      expectTypeOf(actualEmpty).toEqualTypeOf<number[]>();

      const actualWithAlpha = fakeColorHsl(fakerCore, { includeAlpha: true });
      expect(actualWithAlpha).toSatisfy(Array.isArray);
      expectTypeOf(actualWithAlpha).toEqualTypeOf<number[]>();

      const actualUndefined = fakeColorHsl(fakerCore, { format: undefined });
      expect(actualUndefined).toSatisfy(Array.isArray);
      expectTypeOf(actualUndefined).toEqualTypeOf<number[]>();

      const actualDecimal = fakeColorHsl(fakerCore, { format: 'decimal' });
      expect(actualDecimal).toSatisfy(Array.isArray);
      expectTypeOf(actualDecimal).toEqualTypeOf<number[]>();

      const actualDecimalWithAlpha = fakeColorHsl(fakerCore, {
        format: 'decimal',
        includeAlpha: true,
      });
      expect(actualDecimalWithAlpha).toSatisfy(Array.isArray);
      expectTypeOf(actualDecimalWithAlpha).toEqualTypeOf<number[]>();
    });

    it('should return string | number[] when format is a union', () => {
      const fakerCore = createFakerCore();
      const colorFormat = 'decimal' as ColorFormat;
      const maybeStringFormat = 'css' as StringColorFormat | undefined;

      const actualColorFormat = fakeColorHsl(fakerCore, {
        format: colorFormat,
      });
      expect(actualColorFormat).toSatisfy(Array.isArray);
      expectTypeOf(actualColorFormat).toEqualTypeOf<string | number[]>();

      const actualMaybeStringFormat = fakeColorHsl(fakerCore, {
        format: maybeStringFormat,
      });
      expect(actualMaybeStringFormat).toBeTypeOf('string');
      expectTypeOf(actualMaybeStringFormat).toEqualTypeOf<string | number[]>();
    });
  },
});
