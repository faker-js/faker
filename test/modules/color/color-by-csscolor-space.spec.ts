import { expect, it } from 'vitest';
import { fakeColorColorByCSSColorSpace } from '../../../src/modules/color/color-by-csscolor-space';
import { testsFor } from '../../support/tests-for';

testsFor(fakeColorColorByCSSColorSpace, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random color for a CSS color space in decimal format', () => {
      const color = fakeColorColorByCSSColorSpace(fakerCore);
      expect(color).length(3);
      for (const value of color) {
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(1);
      }
    });
  },
});
