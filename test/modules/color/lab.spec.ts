import { describe, expect, expectTypeOf, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import type {
  ColorFormat,
  StringColorFormat,
} from '../../../src/modules/color/_types';
import { fakeColorLab } from '../../../src/modules/color/lab';
import { testsFor } from '../../support/tests-for';

testsFor(fakeColorLab, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random lab color in decimal format', () => {
      const actual = fakeColorLab(fakerCore);

      expectTypeOf(actual).toEqualTypeOf<number[]>();
      expect(actual).toHaveLength(3);
      expect(actual[0]).toBeGreaterThanOrEqual(0);
      expect(actual[0]).toBeLessThanOrEqual(1);
      for (const value of actual) {
        expect(value).toBeGreaterThanOrEqual(-100);
        expect(value).toBeLessThanOrEqual(100);
      }
    });

    describe(`lab({ format: 'decimal' })`, () => {
      it('should return a random lab color in decimal format', () => {
        const actual = fakeColorLab(fakerCore, { format: 'decimal' });

        expectTypeOf(actual).toEqualTypeOf<number[]>();
        expect(actual).toHaveLength(3);
        expect(actual[0]).toBeGreaterThanOrEqual(0);
        expect(actual[0]).toBeLessThanOrEqual(1);
        for (const value of actual) {
          expect(value).toBeGreaterThanOrEqual(-100);
          expect(value).toBeLessThanOrEqual(100);
        }
      });
    });

    describe(`lab({ format: 'css' })`, () => {
      it('should return a random lab color in css format', () => {
        const actual = fakeColorLab(fakerCore, { format: 'css' });

        expectTypeOf(actual).toEqualTypeOf<string>();
        expect(actual).toMatch(
          /^lab\((\d*\.?\d*|[0-9]{1,3})% -?\d*\.?\d* -?\d*\.?\d*\)$/
        );
      });
    });

    describe(`lab({ format: 'binary' })`, () => {
      it('should return a random lab color in binary format', () => {
        const actual = fakeColorLab(fakerCore, { format: 'binary' });

        expectTypeOf(actual).toEqualTypeOf<string>();
        expect(actual).toMatch(/^[01]{8,32} [01]{8,32} [01]{8,32}$/);
      });
    });
  },
  manual: () => {
    it('should return number[] when options is empty or format is undefined', () => {
      const fakerCore = createFakerCore();

      const actualEmpty = fakeColorLab(fakerCore, {});
      expect(actualEmpty).toSatisfy(Array.isArray);
      expectTypeOf(actualEmpty).toEqualTypeOf<number[]>();

      const actualUndefined = fakeColorLab(fakerCore, { format: undefined });
      expect(actualUndefined).toSatisfy(Array.isArray);
      expectTypeOf(actualUndefined).toEqualTypeOf<number[]>();
    });

    it('should return string | number[] when format is a union', () => {
      const fakerCore = createFakerCore();
      const colorFormat = 'decimal' as ColorFormat;
      const maybeStringFormat = 'css' as StringColorFormat | undefined;

      const actualColorFormat = fakeColorLab(fakerCore, {
        format: colorFormat,
      });
      expect(actualColorFormat).toSatisfy(Array.isArray);
      expectTypeOf(actualColorFormat).toEqualTypeOf<string | number[]>();

      const actualMaybeStringFormat = fakeColorLab(fakerCore, {
        format: maybeStringFormat,
      });
      expect(actualMaybeStringFormat).toBeTypeOf('string');
      expectTypeOf(actualMaybeStringFormat).toEqualTypeOf<string | number[]>();
    });
  },
});
