import type { FakerCore } from '../../core';

/**
 * Slugifies the given string.
 * Replaces spaces with hyphens and strips punctuation except for dots, hyphens and underscores.
 * By default, only ASCII letters and digits are kept alongside these characters.
 *
 * @param fakerCore The FakerCore to use.
 * @param string The input to slugify. Defaults to `''`.
 * @param options The options to use.
 * @param options.allowUnicode Whether to keep Unicode letters, marks and numbers while still removing Latin accents. Defaults to `false`.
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
     * Whether to keep Unicode letters, marks and numbers while still removing Latin accents.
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
      .replaceAll(/(\p{Script=Latin})[\u0300-\u036F]+/gu, '$1') // removes combining accents after Latin bases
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
