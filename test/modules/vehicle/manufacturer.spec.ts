import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeVehicleManufacturer } from '../../../src/modules/vehicle/manufacturer';
import { testsFor } from '../../support/tests-for';

testsFor(fakeVehicleManufacturer, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random manufacturer', () => {
      const actual = fakeVehicleManufacturer(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.vehicle.manufacturer).toContain(actual);
    });
  },
});
