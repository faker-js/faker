import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeAnimalCrocodilia } from '../../../src/modules/animal/crocodilia';
import { testsFor } from '../../support/tests-for';

testsFor(fakeAnimalCrocodilia, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from crocodilia array', () => {
      const actual = fakeAnimalCrocodilia(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.animal.crocodilia).toContain(actual);
    });
  },
});
