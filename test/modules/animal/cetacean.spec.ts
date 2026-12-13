import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeAnimalCetacean } from '../../../src/modules/animal/cetacean';
import { testsFor } from '../../support/tests-for';

testsFor(fakeAnimalCetacean, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from cetacean array', () => {
      const actual = fakeAnimalCetacean(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.animal.cetacean).toContain(actual);
    });
  },
});
