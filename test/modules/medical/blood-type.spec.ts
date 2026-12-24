import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeMedicalBloodType } from '../../../src/modules/medical/blood-type';
import { testsFor } from '../../support/tests-for';

testsFor(fakeMedicalBloodType, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random value from the blood type array', () => {
      const actual = fakeMedicalBloodType(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.medical.blood_type).toContain(actual);
    });
  },
});
