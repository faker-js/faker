import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeVehicleBicycle } from '../../../src/modules/vehicle/bicycle';
import { testsFor } from '../../support/tests-for';

testsFor(fakeVehicleBicycle, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random type of bicycle', () => {
      const actual = fakeVehicleBicycle(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.vehicle.bicycle_type).toContain(actual);
    });
  },
});
