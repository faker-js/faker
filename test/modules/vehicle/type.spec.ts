import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeVehicleType } from '../../../src/modules/vehicle/type';
import { testsFor } from '../../support/tests-for';

testsFor(fakeVehicleType, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random vehicle type', () => {
      const type = fakeVehicleType(fakerCore);

      expect(type).toBeTruthy();
      expect(type).toBeTypeOf('string');
      expect(fakerCore.locale.vehicle.type).toContain(type);
    });
  },
});
