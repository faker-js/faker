import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeMedicalCondition } from '../../../src/modules/medical/condition';
import { testsFor } from '../../support/tests-for';

testsFor(fakeMedicalCondition, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random value from the condition array', () => {
      const actual = fakeMedicalCondition(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.medical.condition).toContain(actual);
    });
  },
});
