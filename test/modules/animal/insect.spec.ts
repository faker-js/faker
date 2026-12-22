import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeAnimalInsect } from '../../../src/modules/animal/insect';
import { testsFor } from '../../support/tests-for';

testsFor(fakeAnimalInsect, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from insect array', () => {
      const actual = fakeAnimalInsect(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.animal.insect).toContain(actual);
    });
  },
});
