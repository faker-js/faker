import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeMedicalSymptom } from '../../../src/modules/medical/symptom';
import { testsFor } from '../../support/tests-for';

testsFor(fakeMedicalSymptom, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random value from the symptom array', () => {
      const actual = fakeMedicalSymptom(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.medical.symptom).toContain(actual);
    });
  },
});
