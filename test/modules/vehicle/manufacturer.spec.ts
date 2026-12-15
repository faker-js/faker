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
      const manufacturer = fakeVehicleManufacturer(fakerCore);

      expect(manufacturer).toBeTruthy();
      expect(manufacturer).toBeTypeOf('string');
      expect(fakerCore.locale.vehicle.manufacturer).toContain(manufacturer);
    });
  },
});
