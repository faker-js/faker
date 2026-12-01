import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeMedicalSpecialty } from '../../../src/modules/medical/specialty';
import { testsFor } from '../../support/tests-for';

testsFor(fakeMedicalSpecialty, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random value from the specialty array', () => {
      const actual = fakeMedicalSpecialty(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.medical.specialty).toContain(actual);
    });
  },
});
