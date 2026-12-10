import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeAnimalDog } from '../../../src/modules/animal/dog';
import { testsFor } from '../../support/tests-for';

testsFor(fakeAnimalDog, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from dog array', () => {
      const actual = fakeAnimalDog(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.animal.dog).toContain(actual);
    });
  },
});
