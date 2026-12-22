import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeAnimalRabbit } from '../../../src/modules/animal/rabbit';
import { testsFor } from '../../support/tests-for';

testsFor(fakeAnimalRabbit, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from rabbit array', () => {
      const actual = fakeAnimalRabbit(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.animal.rabbit).toContain(actual);
    });
  },
});
