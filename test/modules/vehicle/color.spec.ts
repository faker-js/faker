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
      const actual = fakeVehicleColor(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.color.human).toContain(actual);
    });
  },
});
