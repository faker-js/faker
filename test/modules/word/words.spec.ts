import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeWordWords } from '../../../src/modules/word/words';
import { testsFor } from '../../support/tests-for';

testsFor(fakeWordWords, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with count = 4', 4)
      .capture('with options.count', { count: 4 })
      .capture('with options.count range', { count: { min: 18, max: 20 } });
  },
  seeded: (fakerCore) => {
    it('returns an array of words', () => {
      const actual = fakeWordWords(fakerCore);

      expect(actual).toBeTypeOf('string');
    });
  },
});
