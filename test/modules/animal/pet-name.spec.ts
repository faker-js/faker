import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeAnimalPetName } from '../../../src/modules/animal/pet-name';
import { testsFor } from '../../support/tests-for';

testsFor(fakeAnimalPetName, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from pet name array', () => {
      const actual = fakeAnimalPetName(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.animal.pet_name).toContain(actual);
    });
  },
});
