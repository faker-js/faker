import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeAnimalBird } from '../../../src/modules/animal/bird';
import { testsFor } from '../../support/tests-for';

testsFor(fakeAnimalBird, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from bird array', () => {
      const actual = fakeAnimalBird(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.animal.bird).toContain(actual);
    });
  },
});
