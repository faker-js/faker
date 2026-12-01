import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeMedicalAllergen } from '../../../src/modules/medical/allergen';
import { testsFor } from '../../support/tests-for';

testsFor(fakeMedicalAllergen, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random value from the allergen array', () => {
      const actual = fakeMedicalAllergen(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.medical.allergen).toContain(actual);
    });
  },
});
