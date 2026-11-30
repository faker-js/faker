import { expect, it } from 'vitest';
import { fakeColorLab } from '../../../src/modules/color/lab';
import { testsFor } from '../../support/tests-for';

testsFor(fakeColorLab, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random lab color in decimal format', () => {
      const color = fakeColorLab(fakerCore);
      expect(color).length(3);
      expect(color[0]).toBeGreaterThanOrEqual(0);
      expect(color[0]).toBeLessThanOrEqual(1);
      for (const value of color) {
        expect(value).toBeGreaterThanOrEqual(-100);
        expect(value).toBeLessThanOrEqual(100);
      }
    });
  },
});
