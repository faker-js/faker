import { expect, it } from 'vitest';
import { fakeVehicleVrm } from '../../../src/modules/vehicle/vrm';
import { testsFor } from '../../support/tests-for';

testsFor(fakeVehicleVrm, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random vrm', () => {
      const vrm = fakeVehicleVrm(fakerCore);

      expect(vrm).toBeTruthy();
      expect(vrm).toBeTypeOf('string');
      expect(vrm).toMatch(/^[A-HJ-PR-Y]{2}[0-9]{2}[A-HJ-PR-Z]{3}$/);
    });
  },
});
