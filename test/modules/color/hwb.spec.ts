import { expect, it } from 'vitest';
import { fakeColorHwb } from '../../../src/modules/color/hwb';
import { testsFor } from '../../support/tests-for';

testsFor(fakeColorHwb, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random hwb color in decimal format', () => {
      const color = fakeColorHwb(fakerCore);
      expect(color).length(3);
      expect(color[0]).toBeGreaterThanOrEqual(0);
      expect(color[0]).toBeLessThanOrEqual(360);
      for (const value of color.slice(1)) {
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(1);
      }
    });
  },
});
