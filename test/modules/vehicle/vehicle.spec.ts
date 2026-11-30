import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeVehicleVehicle } from '../../../src/modules/vehicle/vehicle';
import { testsFor } from '../../support/tests-for';

testsFor(fakeVehicleVehicle, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random vehicle', () => {
      const actual = fakeVehicleVehicle(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual.split(' ').length).toBeGreaterThanOrEqual(2);
    });
  },
});
