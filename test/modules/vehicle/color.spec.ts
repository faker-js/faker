import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeVehicleColor } from '../../../src/modules/vehicle/color';
import { testsFor } from '../../support/tests-for';

testsFor(fakeVehicleColor, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random color', () => {
      const color = fakeVehicleColor(fakerCore);

      expect(color).toBeTruthy();
      expect(color).toBeTypeOf('string');
      expect(fakerCore.locale.color.human).toContain(color);
    });
  },
});
