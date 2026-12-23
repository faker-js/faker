import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeVehicleVrm } from '../../../src/modules/vehicle/vrm';
import { testsFor } from '../../support/tests-for';

testsFor(fakeVehicleVrm, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random vrm', () => {
      const actual = fakeVehicleVrm(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toMatch(/^[A-HJ-PR-Y]{2}[0-9]{2}[A-HJ-PR-Z]{3}$/);
    });
  },
});
