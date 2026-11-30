import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeVehicleFuel } from '../../../src/modules/vehicle/fuel';
import { testsFor } from '../../support/tests-for';

testsFor(fakeVehicleFuel, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a fuel type', () => {
      const fuel = fakeVehicleFuel(fakerCore);

      expect(fuel).toBeTruthy();
      expect(fuel).toBeTypeOf('string');
      expect(fakerCore.locale.vehicle.fuel).toContain(fuel);
    });
  },
});
