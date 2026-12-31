import { describe, expect, expectTypeOf, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import type {
  ColorFormat,
  StringColorFormat,
} from '../../../src/modules/color/_types';
import { fakeColorCmyk } from '../../../src/modules/color/cmyk';
import { testsFor } from '../../support/tests-for';

testsFor(fakeColorCmyk, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random cmyk color', () => {
      const actual = fakeColorCmyk(fakerCore);

      expectTypeOf(actual).toEqualTypeOf<number[]>();
      expect(actual).toHaveLength(4);
      for (const value of actual) {
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(1);
      }
    });

    describe(`cmyk({ format: 'decimal' })`, () => {
      it('should return a random cmyk color in decimal format', () => {
        const actual = fakeColorCmyk(fakerCore, { format: 'decimal' });

        expectTypeOf(actual).toEqualTypeOf<number[]>();
        expect(actual).toHaveLength(4);
        for (const value of actual) {
          expect(value).toBeGreaterThanOrEqual(0);
          expect(value).toBeLessThanOrEqual(1);
        }
      });
    });

    describe(`cmyk({ format: 'css' })`, () => {
      it('should return a random cmyk color in css format', () => {
        const actual = fakeColorCmyk(fakerCore, { format: 'css' });

        expectTypeOf(actual).toEqualTypeOf<string>();
        expect(actual).toMatch(
          /^cmyk\([0-9]{1,3}%, [0-9]{1,3}%, [0-9]{1,3}%, [0-9]{1,3}%\)$/
        );
      });
    });

    describe(`cmyk({ format: 'binary' })`, () => {
      it('should return a random cmyk color in binary format', () => {
        const actual = fakeColorCmyk(fakerCore, { format: 'binary' });

        expectTypeOf(actual).toEqualTypeOf<string>();
        expect(actual).toMatch(/^[01]{8,32} [01]{8,32} [01]{8,32} [01]{8,32}$/);
      });
    });
  },
  manual: () => {
    it('should return number[] when options is empty or format is undefined', () => {
      const fakerCore = createFakerCore();

      const actualEmpty = fakeColorCmyk(fakerCore, {});
      expect(actualEmpty).toSatisfy(Array.isArray);
      expectTypeOf(actualEmpty).toEqualTypeOf<number[]>();

      const actualUndefined = fakeColorCmyk(fakerCore, { format: undefined });
      expect(actualUndefined).toSatisfy(Array.isArray);
      expectTypeOf(actualUndefined).toEqualTypeOf<number[]>();
    });

    it('should return string | number[] when format is a union', () => {
      const fakerCore = createFakerCore();
      const colorFormat = 'decimal' as ColorFormat;
      const maybeStringFormat = 'css' as StringColorFormat | undefined;

      const actualColorFormat = fakeColorCmyk(fakerCore, {
        format: colorFormat,
      });
      expect(actualColorFormat).toSatisfy(Array.isArray);
      expectTypeOf(actualColorFormat).toEqualTypeOf<string | number[]>();

      const actualMaybeStringFormat = fakeColorCmyk(fakerCore, {
        format: maybeStringFormat,
      });
      expect(actualMaybeStringFormat).toBeTypeOf('string');
      expectTypeOf(actualMaybeStringFormat).toEqualTypeOf<string | number[]>();
    });
  },
});
