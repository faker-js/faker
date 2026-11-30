import { describe, expect, it } from 'vitest';
import { filterWordListByLength } from '../../../src/modules/word/_filter-word-list-by-length';

describe('filterWordListByLength', () => {
  const wordList = ['foo', 'bar', 'baz', 'a', 'very-long', 'almostRight'];
  const length = 10;

  it('returns the word list itself if no options are given', () => {
    const actual = filterWordListByLength({ wordList });

    expect(actual).toBe(wordList);
  });

  it('returns the words matching the given length', () => {
    const actual = filterWordListByLength({
      wordList,
      length: 3,
    });

    expect(actual).toEqual(['foo', 'bar', 'baz']);
  });

  it('returns the words matching the given length range', () => {
    const actual = filterWordListByLength({
      wordList,
      length: { min: 1, max: 3 },
    });

    expect(actual).toEqual(['foo', 'bar', 'baz', 'a']);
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
    const actual = filterWordListByLength({
      wordList,
      length,
      strategy: 'any-length',
    });

    expect(actual).toBe(wordList);
  });

  it('returns the appropriate words when strategy is "shortest" and no words match the given length', () => {
    const actual = filterWordListByLength({
      wordList,
      length,
      strategy: 'shortest',
    });

    expect(actual).toEqual(['a']);
  });

  it('returns the appropriate words when strategy is "longest" and no words match the given length', () => {
    const actual = filterWordListByLength({
      wordList,
      length,
      strategy: 'longest',
    });

    expect(actual).toEqual(['almostRight']);
  });

  it('returns the appropriate words when strategy is "closest" and no words match the given length', () => {
    const actual = filterWordListByLength({
      wordList,
      length: 10,
      strategy: 'closest',
    });

    expect(actual).toEqual(['very-long', 'almostRight']);
  });

  it('returns the nearest words when the closest length is not the shortest or longest word', () => {
    // Lengths present: 1, 4, 5. The closest length to 3 is 4 (distance 1),
    // not the shortest (1) or longest (5) word (distance 2).
    const actual = filterWordListByLength({
      wordList: ['a', 'wxyz', 'abcde'],
      length: 3,
      strategy: 'closest',
    });

    expect(actual).toEqual(['wxyz']);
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
