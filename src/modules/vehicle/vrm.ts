import type { FakerCore } from '../../core';
import { Faker } from '../../faker';

/**
 * Returns a vehicle registration number (Vehicle Registration Mark - VRM), also known as a license plate or registration code.
 *
 * The format varies by locale (defaulting to the UK format in `en`).
 * Use a country-specific locale such as `fakerFR`, `fakerDE`, or `fakerEN_US` to generate registration numbers in that region's format.
 *
 * @param fakerCore The FakerCore to use.
 *
 * @example
 * fakeVehicleVrm(fakerCore) // 'MF56UPA'
 * fakeVehicleVrm(fakerCoreFR) // 'JY-751-DB'
 *
 * @since 11.0.0
 *
 * @experimental
 */
export function fakeVehicleVrm(fakerCore: FakerCore): string {
  return new Faker(fakerCore).helpers.fake(
    fakerCore.locale.vehicle.vrm_pattern
  );
}
