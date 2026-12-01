import { describe, expect, it } from 'vitest';
import { fakeColorLab } from '../../../src/modules/color/lab';
import { testsFor } from '../../support/tests-for';

testsFor(fakeColorLab, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random lab color in decimal format', () => {
      const actual = fakeColorLab(fakerCore);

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

        expect(actual).toMatch(
          /^lab\((\d*\.?\d*|[0-9]{1,3})% -?\d*\.?\d* -?\d*\.?\d*\)$/
        );
      });
    });

    describe(`lab({ format: 'binary' })`, () => {
      it('should return a random lab color in binary format', () => {
        const actual = fakeColorLab(fakerCore, { format: 'binary' });

        expect(actual).toMatch(/^[01]{8,32} [01]{8,32} [01]{8,32}$/);
      });
    });
  },
});
