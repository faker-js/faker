import type { FakerCore } from '../../core';
import type { NumberOrRange } from '../../utils/types';
import { fakeLoremWords } from './words';

/**
 * Generates a slugified text consisting of the given number of hyphen separated words.
 *
 * @param fakerCore The FakerCore to use.
 * @param wordCount The number of words to generate. Defaults to `3`.
 * @param wordCount.min The minimum number of words to generate.
 * @param wordCount.max The maximum number of words to generate.
 *
 * @example
 * fakeLoremSlug(fakerCore) // 'dolores-illo-est'
 * fakeLoremSlug(fakerCore, 5) // 'delectus-totam-iusto-itaque-placeat'
 * fakeLoremSlug(fakerCore, { min: 1, max: 3 }) // 'illo-ratione'
 *
 * @since 11.0.0
 *
 * @experimental
 */
export function fakeLoremSlug(
  fakerCore: FakerCore,
  wordCount: NumberOrRange = 3
): string {
  const words = fakeLoremWords(fakerCore, wordCount);
  return (
    words
      .normalize('NFKD')
      // Preserve the existing transliteration of Latin accents while keeping other scripts.
      .replaceAll(/([A-Za-z])[\u0300-\u036F]+/g, '$1')
      .normalize('NFC')
      .replaceAll(' ', '-')
      .replaceAll(/[^\p{L}\p{M}\p{N}_.-]+/gu, '')
  );
}
