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
  const normalized = string.normalize('NFKD').replaceAll(' ', '-');
  if (options.allowUnicode) {
    return normalized
      .replaceAll(/([A-Za-z])[\u0300-\u036F]+/g, '$1')
      .normalize('NFC')
      .replaceAll(/[^\p{L}\p{M}\p{N}_.-]+/gu, '');
  }

  return normalized
    .replaceAll(/[\u0300-\u036F]/g, '')
    .replaceAll(/[^\w.-]+/g, '');
}
