import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeWordPreposition } from '../../../src/modules/word/preposition';
import { testsFor } from '../../support/tests-for';

testsFor(fakeWordPreposition, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with length = 4', 4)
      .capture('with options.length', { length: 4 })
      .capture('with options.strategy', { strategy: 'shortest' })
      .capture('with options.length and options.strategy', {
        length: { min: 18, max: 20 },
        strategy: 'closest',
      });
  },
  seeded: (fakerCore) => {
    it('should return preposition from preposition array', () => {
      const actual = fakeWordPreposition(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.word.preposition).toContain(actual);
    });
  },
});
