import { expect, it } from 'vitest';
import { vinCheckDigit } from '../../../src/modules/vehicle/vin';
import { fakeVehicleVin } from '../../../src/modules/vehicle/vin';
import { testsFor } from '../../support/tests-for';

testsFor(fakeVehicleVin, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('returns valid vin number', () => {
      const vin = fakeVehicleVin(fakerCore);
      expect(vin).toMatch(
        /^([A-HJ-NPR-Z0-9]{10}[A-HJ-NPR-Z0-9]{1}[A-HJ-NPR-Z0-9]{1}\d{5})$/
      );
    });

    it('should return valid vin number', () => {
      const vin = fakeVehicleVin(fakerCore);

      expect(vin).toBeTruthy();
      expect(vin).toBeTypeOf('string');
      expect(vin).toMatch(
        /^([A-HJ-NPR-Z0-9]{10}[A-HJ-NPR-Z0-9]{1}[A-HJ-NPR-Z0-9]{1}\d{5})$/
      );
    });

    it('should add the check digit at the correct position', () => {
      const vin = fakeVehicleVin(fakerCore);

      expect(vin[8]).toBe(vinCheckDigit(vin));
    });
  },
});
