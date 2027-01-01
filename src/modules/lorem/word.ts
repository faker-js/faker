import type { FakerCore } from '../../core';
import type { LengthStrategyType, NumberOrRange } from '../../utils/types';
import { fakeHelpersArrayElement } from '../helpers/array-element';
import { filterWordListByLength } from '../word/_filter-word-list-by-length';
import lexicon from './_lexicon';

/**
 * Generates a word of a specified length from the Latin lorem words.
 *
 * @param fakerCore The FakerCore to use.
 * @param options The expected length of the word or the options to use.
 * @param options.length The expected length of the word.
 * @param options.strategy The strategy to apply when no words with a matching length are found. Defaults to `'fail'`.
 *
 * @example
 * fakeLoremWord(fakerCore) // 'temporibus'
 * fakeLoremWord(fakerCore, 5) // 'velit'
 * fakeLoremWord(fakerCore, { strategy: 'shortest' }) // 'a'
 * fakeLoremWord(fakerCore, { length: { min: 5, max: 7 }, strategy: 'fail' }) // 'quaerat'
 *
 * @since 11.0.0
 *
 * @experimental
 */
export function fakeLoremWord(
  fakerCore: FakerCore,
  options:
    | number
    | {
        /**
         * The expected length of the word.
         *
         * If not provided, a word of any length is returned.
         */
        length?: NumberOrRange;
        /**
         * The strategy to apply when no words with a matching length are found.
         *
         * @default 'fail'
         */
        strategy?: LengthStrategyType;
      } = {}
): string {
  if (typeof options === 'number') {
    options = { length: options };
  }

  return fakeHelpersArrayElement(
    fakerCore,
    filterWordListByLength({
      ...options,
      wordList: lexicon,
    })
  );
}
