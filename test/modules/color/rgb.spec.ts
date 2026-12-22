import { describe, expect, it } from 'vitest';
import { fakeColorRgb } from '../../../src/modules/color/rgb';
import { testsFor } from '../../support/tests-for';

testsFor(fakeColorRgb, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random rgb hex color', () => {
      const actual = fakeColorRgb(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual).toMatch(/^#[a-f0-9]{6}$/);
    });

    describe(`rgb({ prefix: '0x' })`, () => {
      it('should return a random rgb hex color with 0x prefix', () => {
        const actual = fakeColorRgb(fakerCore, { prefix: '0x' });

        expect(actual).toMatch(/^0x[a-f0-9]{6}$/);
      });
    });

    describe(`rgb({ prefix: '0x', casing: 'lower' })`, () => {
      it('should return a random rgb hex color with 0x prefix and lower casing only', () => {
        const actual = fakeColorRgb(fakerCore, {
          prefix: '0x',
          casing: 'lower',
        });

        expect(actual).toMatch(/^0x[a-f0-9]{6}$/);
      });
    });

    describe(`rgb({ prefix: '0x', casing: 'upper' })`, () => {
      it('should return a random rgb hex color with 0x prefix and upper casing only', () => {
        const actual = fakeColorRgb(fakerCore, {
          prefix: '0x',
          casing: 'upper',
        });

        expect(actual).toMatch(/^0x[A-F0-9]{6}$/);
      });
    });

    describe(`rgb({ format: 'decimal' })`, () => {
      it('should return a random rgb color in decimal format', () => {
        const actual = fakeColorRgb(fakerCore, { format: 'decimal' });

        expect(actual).toHaveLength(3);
        for (const value of actual) {
          expect(value).toBeGreaterThanOrEqual(0);
          expect(value).toBeLessThanOrEqual(255);
        }
      });
    });

    describe(`rgb({ format: 'css' })`, () => {
      it('should return a random rgb color in css format', () => {
        const actual = fakeColorRgb(fakerCore, { format: 'css' });

        expect(actual).toMatch(/^rgb\([0-9]{1,3}, [0-9]{1,3}, [0-9]{1,3}\)$/);
      });
    });

    describe(`rgb({ format: 'binary' })`, () => {
      it('should return a random rgb color in binary format', () => {
        const actual = fakeColorRgb(fakerCore, { format: 'binary' });

        expect(actual).toMatch(/^[01]{8} [01]{8} [01]{8}$/);
      });
    });

    describe(`rgb({ includeAlpha: true })`, () => {
      it('should return a random rgb color in hex format with alpha value', () => {
        const actual = fakeColorRgb(fakerCore, { includeAlpha: true });

        expect(actual).toMatch(/^#[a-fA-F0-9]{8}$/);
      });
    });

    describe(`rgb({ format: 'decimal', includeAlpha: true })`, () => {
      it('should return a random rgb color in decimal format with alpha value', () => {
        const actual = fakeColorRgb(fakerCore, {
          format: 'decimal',
          includeAlpha: true,
        });

        expect(actual.at(-1)).toBeGreaterThanOrEqual(0);
        expect(actual.at(-1)).toBeLessThanOrEqual(1);
        for (const value of actual.slice(0, 4)) {
          expect(value).toBeGreaterThanOrEqual(0);
          expect(value).toBeLessThanOrEqual(255);
        }
      });
    });

    describe(`rgb({ format: 'binary', includeAlpha: true })`, () => {
      it('should return a random rgb color in binary format with alpha value', () => {
        const actual = fakeColorRgb(fakerCore, {
          format: 'binary',
          includeAlpha: true,
        });

        expect(actual).toMatch(/^[01]{8} [01]{8} [01]{8} [01]{8,32}$/);
      });
    });

    describe(`rgb({ format: 'css', includeAlpha: true })`, () => {
      it('should return a random rgb color in css format with alpha value', () => {
        const actual = fakeColorRgb(fakerCore, {
          format: 'css',
          includeAlpha: true,
        });

        expect(actual).toMatch(
          /^rgba\([0-9]{1,3}, [0-9]{1,3}, [0-9]{1,3}, \d*\.?\d*\)$/
        );
      });
    });
  },
});
