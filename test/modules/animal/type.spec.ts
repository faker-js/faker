import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeAnimalType } from '../../../src/modules/animal/type';
import { testsFor } from '../../support/tests-for';

testsFor(fakeAnimalType, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from type array', () => {
      const actual = fakeAnimalType(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.animal.type).toContain(actual);
    });
  },
});
