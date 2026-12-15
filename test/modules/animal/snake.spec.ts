import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeAnimalSnake } from '../../../src/modules/animal/snake';
import { testsFor } from '../../support/tests-for';

testsFor(fakeAnimalSnake, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from snake array', () => {
      const actual = fakeAnimalSnake(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.animal.snake).toContain(actual);
    });
  },
});
