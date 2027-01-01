import type { FakerCore } from '../../core';

/**
 * Slugifies the given string.
 * Replaces spaces with hyphens and strips punctuation except for dots, hyphens and underscores.
 * By default, only ASCII letters and digits are kept alongside these characters.
 *
 * @param fakerCore The FakerCore to use.
 * @param string The input to slugify. Defaults to `''`.
 * @param options The options to use.
 * @param options.allowUnicode Whether to keep Unicode letters, marks and
 * numbers. Accents are still removed from Latin letters, so that words like
 * `café` give the same ASCII slug as by default. Marks in other scripts are
 * kept, because removing them could change the word without making the slug
 * ASCII. Defaults to `false`.
 *
 * @example
 * fakeHelpersSlugify(fakerCore) // ''
 * fakeHelpersSlugify(fakerCore, "Hello world!") // 'Hello-world'
 * fakeHelpersSlugify(fakerCore, 'café 猫!', { allowUnicode: false }) // 'cafe-'
 * fakeHelpersSlugify(fakerCore, 'café 猫!', { allowUnicode: true }) // 'cafe-猫'
 *
 * @since 11.0.0
 *
 * @experimental
 */
export function fakeHelpersSlugify(
  fakerCore: FakerCore,
  string: string = '',
  options: {
    /**
     * Whether to keep Unicode letters, marks and numbers. Accents are still
     * removed from Latin letters, so that words like `café` give the same ASCII
     * slug as by default. Marks in other scripts are kept, because removing
     * them could change the word without making the slug ASCII.
     *
     * @default false
     */
    allowUnicode?: boolean;
  } = {}
): string {
  const { allowUnicode = false } = options;

  if (allowUnicode) {
    return string
      .normalize('NFKD') // decomposes characters, e.g. è into e + a combining grave accent
      .replaceAll(/(\p{Script=Latin})[\u0300-\u036F]+/gu, '$1') // removes accents from Latin letters only, see allowUnicode for the reason
      .replaceAll(' ', '-') // replaces spaces with hyphens
      .normalize('NFC') // recomposes characters with their remaining marks
      .replaceAll(/[^\p{L}\p{M}\p{N}_.-]+/gu, ''); // keeps letters, marks, numbers, underscores, dots and hyphens
  }

  return string
    .normalize('NFKD') // decomposes characters, e.g. è into e + a combining grave accent
    .replaceAll(/[\u0300-\u036F]/g, '') // removes combining marks
    .replaceAll(' ', '-') // replaces spaces with hyphens
    .replaceAll(/[^\w.-]+/g, ''); // removes all non-word characters except for dots and hyphens
}
