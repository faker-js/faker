import { describe, expect, it } from 'vitest';
import { faker } from '../../src';
import { filterWordListByLength } from '../../src/modules/word/_filter-word-list-by-length';
import { WordModule } from '../../src/modules/word/module';
import { seededTests } from '../support/seeded-runs';
import { snapshotModuleApi } from '../support/snapshot-module-api';
import { times } from '../support/times';

const NON_SEEDED_BASED_RUN = 5;

describe('word', () => {
  snapshotModuleApi({ WordModule });

  seededTests(faker, 'word', (t) => {
    t.describeEach(
      'adjective',
      'adverb',
      'conjunction',
      'interjection',
      'noun',
      'preposition',
      'verb',
      'sample'
    )((t) => {
      t.it('noArgs')
        .it('with length = 4', 4)
        .it('with options.length', { length: 4 })
        .it('with options.strategy', { strategy: 'shortest' })
        .it('with options.length and options.strategy', {
          length: { min: 18, max: 20 },
          strategy: 'closest',
        });
    });

    t.describe('words', (t) => {
      t.it('noArgs')
        .it('with count = 4', 4)
        .it('with options.count', { count: 4 })
        .it('with options.count range', { count: { min: 18, max: 20 } });
    });
  });

  describe('filterWordListByLength', () => {
    const wordList = ['foo', 'bar', 'baz', 'a', 'very-long', 'almostRight'];
    const length = 10;

    it('returns the word list itself if no options are given', () => {
      const result = filterWordListByLength({ wordList });
      expect(result).toBe(wordList);
    });

    it('returns the words matching the given length', () => {
      const result = filterWordListByLength({
        wordList,
        length: 3,
      });
      expect(result).toEqual(['foo', 'bar', 'baz']);
    });

    it('returns the words matching the given length range', () => {
      const result = filterWordListByLength({
        wordList,
        length: { min: 1, max: 3 },
      });
      expect(result).toEqual(['foo', 'bar', 'baz', 'a']);
    });

    it('by default throws an error when no words match the given length', () => {
      expect(() => {
        filterWordListByLength({
          wordList,
          length,
        });
      }).toThrow('No words found that match the given length.');
    });

    it('returns the appropriate words when strategy is "any-length" and no words match the given length', () => {
      const result = filterWordListByLength({
        wordList,
        length,
        strategy: 'any-length',
      });
      expect(result).toBe(wordList);
    });

    it('returns the appropriate words when strategy is "shortest" and no words match the given length', () => {
      const result = filterWordListByLength({
        wordList,
        length,
        strategy: 'shortest',
      });
      expect(result).toEqual(['a']);
    });

    it('returns the appropriate words when strategy is "longest" and no words match the given length', () => {
      const result = filterWordListByLength({
        wordList,
        length,
        strategy: 'longest',
      });
      expect(result).toEqual(['almostRight']);
    });

    it('returns the appropriate words when strategy is "closest" and no words match the given length', () => {
      const result = filterWordListByLength({
        wordList,
        length: 10,
        strategy: 'closest',
      });
      expect(result).toEqual(['very-long', 'almostRight']);
    });

    it('returns the nearest words when the closest length is not the shortest or longest word', () => {
      // Lengths present: 1, 4, 5. The closest length to 3 is 4 (distance 1),
      // not the shortest (1) or longest (5) word (distance 2).
      const result = filterWordListByLength({
        wordList: ['a', 'wxyz', 'abcde'],
        length: 3,
        strategy: 'closest',
      });
      expect(result).toEqual(['wxyz']);
    });

    it('throws an error when strategy is "fail" and no words match the given length', () => {
      expect(() => {
        filterWordListByLength({
          wordList,
          length,
          strategy: 'fail',
        });
      }).toThrow('No words found that match the given length.');
    });
  });

  describe.each(times(NON_SEEDED_BASED_RUN).map(() => faker.seed()))(
    'random seeded tests for seed %i',
    () => {
      describe(`adjective`, () => {
        it('should return adjective from adjective array', () => {
          const actual = faker.word.adjective();

          expect(actual).toBeTruthy();
          expect(actual).toBeTypeOf('string');
          expect(faker.definitions.word.adjective).toContain(actual);
        });
      });

      describe(`adverb`, () => {
        it('should return adverb from adverb array', () => {
          const actual = faker.word.adverb();

          expect(actual).toBeTruthy();
          expect(actual).toBeTypeOf('string');
          expect(faker.definitions.word.adverb).toContain(actual);
        });
      });

      describe(`conjunction`, () => {
        it('should return conjunction from conjunction array', () => {
          const actual = faker.word.conjunction();

          expect(actual).toBeTruthy();
          expect(actual).toBeTypeOf('string');
          expect(faker.definitions.word.conjunction).toContain(actual);
        });
      });

      describe(`interjection`, () => {
        it('should return interjection from interjection array', () => {
          const actual = faker.word.interjection();

          expect(actual).toBeTruthy();
          expect(actual).toBeTypeOf('string');
          expect(faker.definitions.word.interjection).toContain(actual);
        });
      });

      describe(`noun`, () => {
        it('should return noun from noun array', () => {
          const actual = faker.word.noun();

          expect(actual).toBeTruthy();
          expect(actual).toBeTypeOf('string');
          expect(faker.definitions.word.noun).toContain(actual);
        });
      });

      describe(`preposition`, () => {
        it('should return preposition from preposition array', () => {
          const actual = faker.word.preposition();

          expect(actual).toBeTruthy();
          expect(actual).toBeTypeOf('string');
          expect(faker.definitions.word.preposition).toContain(actual);
        });
      });

      describe(`verb`, () => {
        it('should return verb from verb array', () => {
          const actual = faker.word.verb();

          expect(actual).toBeTruthy();
          expect(actual).toBeTypeOf('string');
          expect(faker.definitions.word.verb).toContain(actual);
        });
      });
    }
  );
});
