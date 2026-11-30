import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeMedicalDrugName } from '../../../src/modules/medical/drug-name';
import { testsFor } from '../../support/tests-for';

testsFor(fakeMedicalDrugName, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random value from the drug name array', () => {
      const actual = fakeMedicalDrugName(fakerCore);
      expect(fakerCore.locale.medical.drug_name).toContain(actual);
    });
  },
});
