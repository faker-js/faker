import { expect, it } from 'vitest';
import { fakeColorRgb } from '../../../src/modules/color/rgb';
import { testsFor } from '../../support/tests-for';

testsFor(fakeColorRgb, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random rgb hex color', () => {
      const color = fakeColorRgb(fakerCore);
      expect(color).match(/^(#[a-f0-9]{6})$/);
    });
  },
});
