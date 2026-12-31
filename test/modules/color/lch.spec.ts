import { describe, expect, expectTypeOf, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import type {
  ColorFormat,
  StringColorFormat,
} from '../../../src/modules/color/_types';
import { fakeColorLch } from '../../../src/modules/color/lch';
import {
  RANDOMIZER_MAX_VALUE,
  RANDOMIZER_MIN_VALUE,
} from '../../support/randomizers';
import { testsFor } from '../../support/tests-for';

testsFor(fakeColorLch, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random lch color in decimal format', () => {
      const actual = fakeColorLch(fakerCore);

      expectTypeOf(actual).toEqualTypeOf<number[]>();
      expect(actual).toHaveLength(3);

      const [lightness, chroma, hue] = actual;

      expect(lightness).toBeGreaterThanOrEqual(0);
      expect(lightness).toBeLessThanOrEqual(1);
      expect(chroma).toBeGreaterThanOrEqual(0);
      expect(chroma).toBeLessThanOrEqual(230);
      expect(hue).toBeGreaterThanOrEqual(0);
      expect(hue).toBeLessThanOrEqual(360);
    });

    it('should be able to return the boundary values (min)', () => {
      const fakerCore = createFakerCore({
        randomizer: RANDOMIZER_MIN_VALUE,
      });
      const actual = fakeColorLch(fakerCore);

      expect(actual).toStrictEqual([0, 0, 0]);
    });

    it('should be able to return the boundary values (max)', () => {
      const fakerCore = createFakerCore({
        randomizer: RANDOMIZER_MAX_VALUE,
      });
      const actual = fakeColorLch(fakerCore);
      const [lightness, chroma, hue] = actual;

      expect(lightness).toBeCloseTo(1, 5);
      expect(chroma).toBe(230);
      expect(hue).toBe(360);
    });

    describe(`lch({ format: 'decimal' })`, () => {
      it('should return a random lch color in decimal format', () => {
        const actual = fakeColorLch(fakerCore, { format: 'decimal' });

        expectTypeOf(actual).toEqualTypeOf<number[]>();
        expect(actual).toHaveLength(3);

        const [lightness, chroma, hue] = actual;

        expect(lightness).toBeGreaterThanOrEqual(0);
        expect(lightness).toBeLessThanOrEqual(1);
        expect(chroma).toBeGreaterThanOrEqual(0);
        expect(chroma).toBeLessThanOrEqual(230);
        expect(hue).toBeGreaterThanOrEqual(0);
        expect(hue).toBeLessThanOrEqual(360);
      });
    });

    describe(`lch({ format: 'css' })`, () => {
      it('should return a random lch color in css format', () => {
        const actual = fakeColorLch(fakerCore, { format: 'css' });

        expectTypeOf(actual).toEqualTypeOf<string>();
        expect(actual).toMatch(
          /^lch\((\d*\.?\d*|[0-9]{1,3})% \d*\.?\d* \d*\.?\d*\)$/
        );
      });
    });

    describe(`lch({ format: 'binary' })`, () => {
      it('should return a random lch color in binary format', () => {
        const actual = fakeColorLch(fakerCore, { format: 'binary' });

        expectTypeOf(actual).toEqualTypeOf<string>();
        expect(actual).toMatch(/^[01]{8,32} [01]{8,32} [01]{8,32}$/);
      });
    });
  },
  manual: () => {
    it('should return number[] when options is empty or format is undefined', () => {
      const fakerCore = createFakerCore();

      const actualEmpty = fakeColorLch(fakerCore, {});
      expect(actualEmpty).toSatisfy(Array.isArray);
      expectTypeOf(actualEmpty).toEqualTypeOf<number[]>();

      const actualUndefined = fakeColorLch(fakerCore, { format: undefined });
      expect(actualUndefined).toSatisfy(Array.isArray);
      expectTypeOf(actualUndefined).toEqualTypeOf<number[]>();
    });

    it('should return string | number[] when format is a union', () => {
      const fakerCore = createFakerCore();
      const colorFormat = 'decimal' as ColorFormat;
      const maybeStringFormat = 'css' as StringColorFormat | undefined;

      const actualColorFormat = fakeColorLch(fakerCore, {
        format: colorFormat,
      });
      expect(actualColorFormat).toSatisfy(Array.isArray);
      expectTypeOf(actualColorFormat).toEqualTypeOf<string | number[]>();

      const actualMaybeStringFormat = fakeColorLch(fakerCore, {
        format: maybeStringFormat,
      });
      expect(actualMaybeStringFormat).toBeTypeOf('string');
      expectTypeOf(actualMaybeStringFormat).toEqualTypeOf<string | number[]>();
    });
  },
});
