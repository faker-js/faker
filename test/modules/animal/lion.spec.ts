import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeAnimalLion } from '../../../src/modules/animal/lion';
import { testsFor } from '../../support/tests-for';

testsFor(fakeAnimalLion, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from lion array', () => {
      const actual = fakeAnimalLion(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.animal.lion).toContain(actual);
    });
  },
});
