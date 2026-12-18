import { describe, expect, it } from 'vitest';
import { Faker, faker } from '../../src';
import { VehicleModule } from '../../src/modules/vehicle/module';
import { vinCheckDigit } from '../../src/modules/vehicle/vin';
import {
  RANDOMIZER_MAX_VALUE,
  RANDOMIZER_MIN_VALUE,
} from '../support/randomizers';
import { seededTests } from '../support/seeded-runs';
import { snapshotModuleApi } from '../support/snapshot-module-api';
import { times } from '../support/times';

const NON_SEEDED_BASED_RUN = 5;

describe('vehicle', () => {
  snapshotModuleApi({ VehicleModule });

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

  describe('vin()', () => {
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
  });

  seededTests(faker, 'vehicle', (t) => {
    t.itEach(
      'vehicle',
      'manufacturer',
      'model',
      'type',
      'fuel',
      'vin',
      'color',
      'vrm',
      'bicycle'
    );
  });

  describe.each(times(NON_SEEDED_BASED_RUN).map(() => faker.seed()))(
    'random seeded tests for seed %i',
    () => {
      describe('vehicle()', () => {
        it('should return a random vehicle', () => {
          const vehicle = faker.vehicle.vehicle();

          expect(vehicle).toBeTruthy();
          expect(vehicle).toBeTypeOf('string');
          expect(vehicle.split(' ').length).toBeGreaterThanOrEqual(2);
        });
      });

      describe('manufacturer()', () => {
        it('should return random manufacturer', () => {
          const manufacturer = faker.vehicle.manufacturer();

          expect(manufacturer).toBeTruthy();
          expect(manufacturer).toBeTypeOf('string');
          expect(faker.definitions.vehicle.manufacturer).toContain(
            manufacturer
          );
        });
      });

      describe('model()', () => {
        it('should return random vehicle model', () => {
          const model = faker.vehicle.model();

          expect(model).toBeTruthy();
          expect(model).toBeTypeOf('string');
          expect(faker.definitions.vehicle.model).toContain(model);
        });
      });

      describe('type()', () => {
        it('should return random vehicle type', () => {
          const type = faker.vehicle.type();

          expect(type).toBeTruthy();
          expect(type).toBeTypeOf('string');
          expect(faker.definitions.vehicle.type).toContain(type);
        });
      });

      describe('fuel()', () => {
        it('should return a fuel type', () => {
          const fuel = faker.vehicle.fuel();

          expect(fuel).toBeTruthy();
          expect(fuel).toBeTypeOf('string');
          expect(faker.definitions.vehicle.fuel).toContain(fuel);
        });
      });

      describe('color()', () => {
        it('should return a random color', () => {
          const color = faker.vehicle.color();

          expect(color).toBeTruthy();
          expect(color).toBeTypeOf('string');
          expect(faker.definitions.color.human).toContain(color);
        });
      });

      describe('vin()', () => {
        it('returns valid vin number', () => {
          const vin = faker.vehicle.vin();
          // 49 CFR § 565.15(d)(1), Table VII never uses U, Z or 0.
          expect(vin).toMatch(
            /^([A-HJ-NPR-Z0-9]{9}[1-9A-HJ-NPR-TV-Y][A-HJ-NPR-Z0-9]{1}[A-HJ-NPR-Z0-9]{1}\d{5})$/
          );
        });

        it('should return valid vin number', () => {
          const vin = faker.vehicle.vin();

          expect(vin).toBeTruthy();
          expect(vin).toBeTypeOf('string');
          // 49 CFR § 565.15(d)(1), Table VII never uses U, Z or 0.
          expect(vin).toMatch(
            /^([A-HJ-NPR-Z0-9]{9}[1-9A-HJ-NPR-TV-Y][A-HJ-NPR-Z0-9]{1}[A-HJ-NPR-Z0-9]{1}\d{5})$/
          );
        });

        it('should add the check digit at the correct position', () => {
          const vin = faker.vehicle.vin();

          expect(vin[8]).toBe(vinCheckDigit(vin));
        });
      });

      describe('vrm()', () => {
        it('should return a random vrm', () => {
          const vrm = faker.vehicle.vrm();

          expect(vrm).toBeTruthy();
          expect(vrm).toBeTypeOf('string');
          expect(vrm).toMatch(/^[A-HJ-PR-Y]{2}[0-9]{2}[A-HJ-PR-Z]{3}$/);
        });
      });

      describe('bicycle()', () => {
        it('should return a random type of bicycle', () => {
          const bicycle = faker.vehicle.bicycle();

          expect(bicycle).toBeTruthy();
          expect(bicycle).toBeTypeOf('string');
          expect(faker.definitions.vehicle.bicycle_type).toContain(bicycle);
        });
      });
    }
  );
});
