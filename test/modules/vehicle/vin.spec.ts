import { describe, expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import {
  fakeVehicleVin,
  vinCheckDigit,
} from '../../../src/modules/vehicle/vin';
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
    it('should return valid vin number', () => {
      const actual = fakeVehicleVin(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      // 49 CFR § 565.15(d)(1), Table VII never uses U, Z or 0.
      expect(actual).toMatch(
        /^([A-HJ-NPR-Z0-9]{9}[1-9A-HJ-NPR-TV-Y][A-HJ-NPR-Z0-9]{1}[A-HJ-NPR-Z0-9]{1}\d{5})$/
      );
    });

    it('should add the check digit at the correct position', () => {
      const actual = fakeVehicleVin(fakerCore);

      expect(actual[8]).toBe(vinCheckDigit(actual));
    });
  },
  manual: () => {
    it.each([
      ['min', RANDOMIZER_MIN_VALUE, '1'],
      ['max', RANDOMIZER_MAX_VALUE, 'Y'],
    ])(
      'should use a valid model year code with the %s randomizer',
      (_, randomizer, expected) => {
        const fakerCore = createFakerCore({ randomizer });
        const actual = fakeVehicleVin(fakerCore);

        expect(actual[9]).toBe(expected);
      }
    );

    describe('vinCheckDigit()', () => {
      it.each([
        ['1M8GDM9AXKP042788', 'X'],
        ['1HGCM82633A004352', '3'],
        ['CYRK551V7PAZ82113', '7'],
        ['XW7ZNNSB8TUM84882', '8'],
        ['859FAH8Z23JL19477', '2'],
      ])('calculates the check digit for %s', (vin, expected) => {
        expect(vinCheckDigit(vin)).toBe(expected);
      });
    });
  },
});
