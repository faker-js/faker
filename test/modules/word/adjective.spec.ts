import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeWordAdjective } from '../../../src/modules/word/adjective';
import { testsFor } from '../../support/tests-for';

testsFor(fakeWordAdjective, {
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
    it('should return adjective from adjective array', () => {
      const actual = fakeWordAdjective(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.word.adjective).toContain(actual);
    });
  },
});
