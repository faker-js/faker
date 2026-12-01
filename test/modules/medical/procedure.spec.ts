import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeMedicalProcedure } from '../../../src/modules/medical/procedure';
import { testsFor } from '../../support/tests-for';

testsFor(fakeMedicalProcedure, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random value from the procedure array', () => {
      const actual = fakeMedicalProcedure(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.medical.procedure).toContain(actual);
    });
  },
});
