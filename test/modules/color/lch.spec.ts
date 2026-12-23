import { describe, expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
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

        expect(actual).toMatch(
          /^lch\((\d*\.?\d*|[0-9]{1,3})% \d*\.?\d* \d*\.?\d*\)$/
        );
      });
    });

    describe(`lch({ format: 'binary' })`, () => {
      it('should return a random lch color in binary format', () => {
        const actual = fakeColorLch(fakerCore, { format: 'binary' });

        expect(actual).toMatch(/^[01]{8,32} [01]{8,32} [01]{8,32}$/);
      });
    });
  },
});
