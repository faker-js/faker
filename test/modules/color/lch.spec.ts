import { expect, it } from 'vitest';
import { Faker } from '../../../src';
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
      const color = fakeColorLch(fakerCore);
      expect(color).length(3);
      const [lightness, chroma, hue] = color;
      expect(lightness).toBeGreaterThanOrEqual(0);
      expect(lightness).toBeLessThanOrEqual(1);
      expect(chroma).toBeGreaterThanOrEqual(0);
      expect(chroma).toBeLessThanOrEqual(230);
      expect(hue).toBeGreaterThanOrEqual(0);
      expect(hue).toBeLessThanOrEqual(360);
    });

    it('should be able to return the boundary values (min)', () => {
      const customFaker = new Faker({
        randomizer: RANDOMIZER_MIN_VALUE,
      });
      expect(customFaker.color.lch()).toStrictEqual([0, 0, 0]);
    });

    it('should be able to return the boundary values (max)', () => {
      const customFaker = new Faker({
        randomizer: RANDOMIZER_MAX_VALUE,
      });
      const [lightness, chroma, hue] = customFaker.color.lch();
      expect(lightness).toBeCloseTo(1, 5);
      expect(chroma).toBe(230);
      expect(hue).toBe(360);
    });
  },
});
