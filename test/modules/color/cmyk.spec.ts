import { expect, it } from 'vitest';
import { fakeColorCmyk } from '../../../src/modules/color/cmyk';
import { testsFor } from '../../support/tests-for';

testsFor(fakeColorCmyk, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random cmyk color', () => {
      const color = fakeColorCmyk(fakerCore);
      expect(color).length(4);
      for (const value of color) {
        expect(value).toBeGreaterThanOrEqual(0);
        expect(value).toBeLessThanOrEqual(1);
      }
    });
  },
});
