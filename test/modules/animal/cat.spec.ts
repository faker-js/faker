import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeAnimalCat } from '../../../src/modules/animal/cat';
import { testsFor } from '../../support/tests-for';

testsFor(fakeAnimalCat, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from cat array', () => {
      const actual = fakeAnimalCat(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.animal.cat).toContain(actual);
    });
  },
});
