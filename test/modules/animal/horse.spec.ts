import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeAnimalHorse } from '../../../src/modules/animal/horse';
import { testsFor } from '../../support/tests-for';

testsFor(fakeAnimalHorse, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from horse array', () => {
      const actual = fakeAnimalHorse(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.animal.horse).toContain(actual);
    });
  },
});
