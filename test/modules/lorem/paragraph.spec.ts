import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeLoremParagraph } from '../../../src/modules/lorem/paragraph';
import { testsFor } from '../../support/tests-for';
import { times } from '../../support/times';

testsFor(fakeLoremParagraph, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with length', 10)
      .capture('with length range', { min: 10, max: 20 });
  },
  seeded: (fakerCore) => {
    it('should return a paragraph', () => {
      const actual = fakeLoremParagraph(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual.at(-1)).toBe('.');
    });

    it.each(times(10))(
      'should return a paragraph with %i sentences',
      (sentenceCount) => {
        const actual = fakeLoremParagraph(fakerCore, sentenceCount);

        expect(actual).toBeTruthy();
        expect(actual).toBeTypeOf('string');
        expect(actual.at(-1)).toBe('.');

        const sentences = actual.split('. ');

        expect(sentences.length).toBeGreaterThanOrEqual(sentenceCount);
        expect(sentences.length).toBeLessThanOrEqual(sentenceCount + 3);
      }
    );

    it('should return a paragraph with a random amount of sentences', () => {
      const actual = fakeLoremParagraph(fakerCore, { min: 10, max: 20 });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');

      const sentences = actual.split('. ');

      expect(sentences.length).toBeGreaterThanOrEqual(10);
      expect(sentences.length).toBeLessThanOrEqual(20);
    });
  },
});
