import { describe, expect, it } from 'vitest';
import { VehicleModule } from '../../../src/modules/vehicle/module';
import { vinCheckDigit } from '../../../src/modules/vehicle/vin';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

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
});
