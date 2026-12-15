import { expect, it } from 'vitest';
import { Faker } from '../../../src';
import { vinCheckDigit } from '../../../src/modules/vehicle/vin';
import { fakeVehicleVin } from '../../../src/modules/vehicle/vin';
import {
  RANDOMIZER_MAX_VALUE,
  RANDOMIZER_MIN_VALUE,
} from '../../support/randomizers';
import { testsFor } from '../../support/tests-for';

testsFor(fakeVehicleVin, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it.each([
      ['min', RANDOMIZER_MIN_VALUE, '1'],
      ['max', RANDOMIZER_MAX_VALUE, 'Y'],
    ])(
      'should use a valid model year code with the %s randomizer',
      (_, randomizer, expected) => {
        const customFaker = new Faker({ randomizer });

        expect(customFaker.vehicle.vin()[9]).toBe(expected);
      }
    );

    it('returns valid vin number', () => {
      const vin = fakeVehicleVin(fakerCore);
      // 49 CFR § 565.15(d)(1), Table VII never uses U, Z or 0.
      expect(vin).toMatch(
        /^([A-HJ-NPR-Z0-9]{9}[1-9A-HJ-NPR-TV-Y][A-HJ-NPR-Z0-9]{1}[A-HJ-NPR-Z0-9]{1}\d{5})$/
      );
    });

    it('should return valid vin number', () => {
      const vin = fakeVehicleVin(fakerCore);

      expect(vin).toBeTruthy();
      expect(vin).toBeTypeOf('string');
      // 49 CFR § 565.15(d)(1), Table VII never uses U, Z or 0.
      expect(vin).toMatch(
        /^([A-HJ-NPR-Z0-9]{9}[1-9A-HJ-NPR-TV-Y][A-HJ-NPR-Z0-9]{1}[A-HJ-NPR-Z0-9]{1}\d{5})$/
      );
    });

    it('should add the check digit at the correct position', () => {
      const vin = fakeVehicleVin(fakerCore);

      expect(vin[8]).toBe(vinCheckDigit(vin));
    });
  },
});
