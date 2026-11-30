import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeVehicleModel } from '../../../src/modules/vehicle/model';
import { testsFor } from '../../support/tests-for';

testsFor(fakeVehicleModel, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random vehicle model', () => {
      const model = fakeVehicleModel(fakerCore);

      expect(model).toBeTruthy();
      expect(model).toBeTypeOf('string');
      expect(fakerCore.locale.vehicle.model).toContain(model);
    });
  },
});
