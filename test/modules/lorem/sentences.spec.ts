import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeLoremSentences } from '../../../src/modules/lorem/sentences';
import { testsFor } from '../../support/tests-for';
import { times } from '../../support/times';

testsFor(fakeLoremSentences, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with length', 10)
      .capture('with length range', { min: 10, max: 20 });
  },
  seeded: (fakerCore) => {
    it('should return sentences', () => {
      const actual = fakeLoremSentences(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual.at(-1)).toBe('.');
    });

    it.each(times(10))('should return %i sentences', (sentenceCount) => {
      const actual = fakeLoremSentences(fakerCore, sentenceCount);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual.at(-1)).toBe('.');

      const sentences = actual.split('. ');

      expect(sentences).toHaveLength(sentenceCount);
    });

    it.each(times(10))(
      'should return %i sentences separated by \\n',
      (sentenceCount) => {
        const separator = '\n';
        const actual = fakeLoremSentences(fakerCore, sentenceCount, separator);

        expect(actual).toBeTruthy();
        expect(actual).toBeTypeOf('string');
        expect(actual.at(-1)).toBe('.');

        const sentences = actual.split(separator);

        expect(sentences).toHaveLength(sentenceCount);

        for (const sentence of sentences) {
          expect(sentence.at(-1)).toBe('.');
        }
      }
    );

    it('should return a random amount of sentences', () => {
      const actual = fakeLoremSentences(fakerCore, { min: 10, max: 20 });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');

      const sentences = actual.split('. ');

      expect(sentences.length).toBeGreaterThanOrEqual(10);
      expect(sentences.length).toBeLessThanOrEqual(20);
    });
  },
});
