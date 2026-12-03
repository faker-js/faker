import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeAnimalRodent } from '../../../src/modules/animal/rodent';
import { testsFor } from '../../support/tests-for';

testsFor(fakeAnimalRodent, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from rodent array', () => {
      const actual = fakeAnimalRodent(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.animal.rodent).toContain(actual);
    });
  },
});
