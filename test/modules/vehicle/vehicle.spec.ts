import { expect, it } from 'vitest';
import { fakeVehicleVehicle } from '../../../src/modules/vehicle/vehicle';
import { testsFor } from '../../support/tests-for';

testsFor(fakeVehicleVehicle, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random vehicle', () => {
      const vehicle = fakeVehicleVehicle(fakerCore);

      expect(vehicle).toBeTruthy();
      expect(vehicle).toBeTypeOf('string');
      expect(vehicle.split(' ').length).toBeGreaterThanOrEqual(2);
    });
  },
});
