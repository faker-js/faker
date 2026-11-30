import { expect, it } from 'vitest';
import { fakeVehicleVrm } from '../../../src/modules/vehicle/vrm';
import { testsFor } from '../../support/tests-for';

testsFor(fakeVehicleVrm, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random vrm', () => {
      const actual = fakeVehicleVrm(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toMatch(/^[A-Z]{2}[0-9]{2}[A-Z]{3}$/);
    });
  },
});
