import { charMapping } from './_char-mappings';

/**
 * Converts the given text to plain ASCII.
 * Accents are stripped, characters with a known mapping are transliterated and all other non-ASCII characters are replaced with their base-36 encoded code point.
 *
 * @param text The text to convert.
 */
export function transliterate(text: string): string {
  // First remove simple accents etc
  const normalized = text
    .normalize('NFKD') //for example è decomposes to as e +  ̀
    .replaceAll(/[\u0300-\u036F]/g, ''); // removes combining marks

  return [...normalized]
    .map((char) => {
      // If we have a mapping for this character, (for Cyrillic, Greek etc) use it
      if (charMapping[char]) {
        return charMapping[char];
      }

      const charCode = char.codePointAt(0) ?? Number.NaN;

      if (charCode < 0x80) {
        // Keep ASCII characters
        return char;
      }

      // Final fallback return the Unicode char code value for Chinese, Japanese, Korean etc, base-36 encoded
      return charCode.toString(36);
    })
    .join('');
}
