import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeLoremSentence } from '../../../src/modules/lorem/sentence';
import { testsFor } from '../../support/tests-for';
import { times } from '../../support/times';

testsFor(fakeLoremSentence, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with length', 10)
      .capture('with length range', { min: 10, max: 20 });
  },
  seeded: (fakerCore) => {
    it('should return a sentence', () => {
      const actual = fakeLoremSentence(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual.at(-1)).toBe('.');
    });

    it.each(times(25))(
      'should return a sentence with %i words',
      (wordCount) => {
        const actual = fakeLoremSentence(fakerCore, wordCount);

        expect(actual).toBeTruthy();
        expect(actual).toBeTypeOf('string');
        expect(actual.at(-1)).toBe('.');

        const words = actual.split(' ');

        expect(words).toHaveLength(wordCount);
      }
    );

    it('should return a sentence with a random amount of words', () => {
      const actual = fakeLoremSentence(fakerCore, { min: 10, max: 20 });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');

      const words = actual.split(' ');

      expect(words.length).toBeGreaterThanOrEqual(10);
      expect(words.length).toBeLessThanOrEqual(20);
    });
  },
});
