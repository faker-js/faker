import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeMedicalDepartment } from '../../../src/modules/medical/department';
import { testsFor } from '../../support/tests-for';

testsFor(fakeMedicalDepartment, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random value from the department array', () => {
      const actual = fakeMedicalDepartment(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.medical.department).toContain(actual);
    });
  },
});
