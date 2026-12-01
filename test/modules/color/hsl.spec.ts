import { describe, expect, it } from 'vitest';
import { fakeColorHsl } from '../../../src/modules/color/hsl';
import { testsFor } from '../../support/tests-for';

testsFor(fakeColorHsl, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random hsl color in decimal format', () => {
      const actual = fakeColorHsl(fakerCore);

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

        expect(actual).toMatch(/^[01]{8,32} [01]{8,32} [01]{8,32}$/);
      });
    });

    describe(`hsl({ format: 'binary', includeAlpha: true })`, () => {
      it('should return a random hsl color in binary format with an alpha value', () => {
        const actual = fakeColorHsl(fakerCore, {
          format: 'binary',
          includeAlpha: true,
        });

        expect(actual).toMatch(/^[01]{8,32} [01]{8,32} [01]{8,32} [01]{8,32}$/);
      });
    });
  },
});
