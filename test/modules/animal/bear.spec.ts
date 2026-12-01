import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeAnimalBear } from '../../../src/modules/animal/bear';
import { testsFor } from '../../support/tests-for';

testsFor(fakeAnimalBear, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from bear array', () => {
      const actual = fakeAnimalBear(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.animal.bear).toContain(actual);
    });
  },
});
