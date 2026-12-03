import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeAnimalFish } from '../../../src/modules/animal/fish';
import { testsFor } from '../../support/tests-for';

testsFor(fakeAnimalFish, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from fish array', () => {
      const actual = fakeAnimalFish(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.animal.fish).toContain(actual);
    });
  },
});
