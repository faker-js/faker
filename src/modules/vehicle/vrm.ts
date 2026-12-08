import type { FakerCore } from '../../core';
import { fakeStringAlpha } from '../string/alpha';
import { fakeStringNumeric } from '../string/numeric';

/**
 * Returns a vehicle registration number (Vehicle Registration Mark - VRM)
 *
 * @param fakerCore The FakerCore to use.
 *
 * @example
 * fakeVehicleVrm(fakerCore) // 'MF56UPA'
 *
 * @since 11.0.0
 *
 * @experimental
 */
export function fakeVehicleVrm(fakerCore: FakerCore): string {
  // I, Q and Z are not used in the memory tag; I and Q are not used in the random letters.
  return `${fakeStringAlpha(fakerCore, {
    length: 2,
    casing: 'upper',
    exclude: ['I', 'Q', 'Z'],
  })}${fakeStringNumeric(fakerCore, {
    length: 2,
    allowLeadingZeros: true,
  })}${fakeStringAlpha(fakerCore, {
    length: 3,
    casing: 'upper',
    exclude: ['I', 'Q'],
  })}`;
}
