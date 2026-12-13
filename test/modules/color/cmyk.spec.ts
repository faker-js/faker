import { describe, expect, it } from 'vitest';
import { fakeColorCmyk } from '../../../src/modules/color/cmyk';
import { testsFor } from '../../support/tests-for';

testsFor(fakeColorCmyk, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random cmyk color', () => {
      const actual = fakeColorCmyk(fakerCore);

      expect(actual).toHaveLength(4);
      for (const value of actual) {
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(1);
      }
    });

    describe(`cmyk({ format: 'decimal' })`, () => {
      it('should return a random cmyk color in decimal format', () => {
        const actual = fakeColorCmyk(fakerCore, { format: 'decimal' });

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

        expect(actual).toMatch(
          /^cmyk\([0-9]{1,3}%, [0-9]{1,3}%, [0-9]{1,3}%, [0-9]{1,3}%\)$/
        );
      });
    });

    describe(`cmyk({ format: 'binary' })`, () => {
      it('should return a random cmyk color in binary format', () => {
        const actual = fakeColorCmyk(fakerCore, { format: 'binary' });

        expect(actual).toMatch(/^[01]{8,32} [01]{8,32} [01]{8,32} [01]{8,32}$/);
      });
    });
  },
});
