import { describe, expect, expectTypeOf, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import type {
  ColorFormat,
  StringColorFormat,
} from '../../../src/modules/color/_types';
import { fakeColorHwb } from '../../../src/modules/color/hwb';
import { testsFor } from '../../support/tests-for';

testsFor(fakeColorHwb, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random hwb color in decimal format', () => {
      const actual = fakeColorHwb(fakerCore);

      expectTypeOf(actual).toEqualTypeOf<number[]>();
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
        const actual = fakeColorHwb(fakerCore, { format: 'decimal' });

        expectTypeOf(actual).toEqualTypeOf<number[]>();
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

        expectTypeOf(actual).toEqualTypeOf<string>();
        expect(actual).toMatch(/^hwb\([0-9]{1,3} [0-9]{1,3}% [0-9]{1,3}%\)$/);
      });
    });

    describe(`hwb({ format: 'binary' })`, () => {
      it('should return a random hwb color in binary format', () => {
        const actual = fakeColorHwb(fakerCore, { format: 'binary' });

        expectTypeOf(actual).toEqualTypeOf<string>();
        expect(actual).toMatch(/^[01]{8,32} [01]{8,32} [01]{8,32}$/);
      });
    });
  },
  manual: () => {
    it('should return number[] when options is empty or format is undefined', () => {
      const fakerCore = createFakerCore();

      const actualEmpty = fakeColorHwb(fakerCore, {});
      expect(actualEmpty).toSatisfy(Array.isArray);
      expectTypeOf(actualEmpty).toEqualTypeOf<number[]>();

      const actualUndefined = fakeColorHwb(fakerCore, { format: undefined });
      expect(actualUndefined).toSatisfy(Array.isArray);
      expectTypeOf(actualUndefined).toEqualTypeOf<number[]>();
    });

    it('should return string | number[] when format is a union', () => {
      const fakerCore = createFakerCore();
      const colorFormat = 'decimal' as ColorFormat;
      const maybeStringFormat = 'css' as StringColorFormat | undefined;

      const actualColorFormat = fakeColorHwb(fakerCore, {
        format: colorFormat,
      });
      expect(actualColorFormat).toSatisfy(Array.isArray);
      expectTypeOf(actualColorFormat).toEqualTypeOf<string | number[]>();

      const actualMaybeStringFormat = fakeColorHwb(fakerCore, {
        format: maybeStringFormat,
      });
      expect(actualMaybeStringFormat).toBeTypeOf('string');
      expectTypeOf(actualMaybeStringFormat).toEqualTypeOf<string | number[]>();
    });
  },
});
