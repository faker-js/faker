import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeAnimalCow } from '../../../src/modules/animal/cow';
import { testsFor } from '../../support/tests-for';

testsFor(fakeAnimalCow, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from cow array', () => {
      const actual = fakeAnimalCow(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.animal.cow).toContain(actual);
    });
  },
});
