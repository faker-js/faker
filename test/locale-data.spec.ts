import { describe, expect, it } from 'vitest';
import { allLocales } from '../src/locales';

function checkLocaleData(data: unknown) {
  if (Array.isArray(data)) {
    it('should not have duplicate entries', () => {
      expect(data).not.toContainDuplicates();
    });
  } else if (typeof data === 'object' && data != null) {
    describe.each(Object.entries(data))('%s', (_, nestedData) => {
      checkLocaleData(nestedData);
    });
  } else {
    // oxlint-disable-next-line vitest/no-disabled-tests -- We keep an explicitly skipped test to document that primitive values are intentionally not checked.
    it.skip('primitives cannot be tested');
  }
}

/**
 * A set of locale data paths that should be ignored when checking for characters.
 * Because these usually contain data using Latin characters that are otherwise not relevant to the locale.
 */
const ignoredCharacterData = new Set([
  '.airline.airline[].iataCode',
  '.airline.airplane[].iataTypeCode',
  '.airline.airport[].iataCode',
  '.finance.currency',
  '.finance.credit_card',
  '.hacker.abbreviation',
  '.internet.domain_suffix',
  '.internet.emoji',
  '.internet.example_email',
  '.internet.free_email',
  '.location.country_code',
  '.metadata',
  '.science.chemical_element[].symbol',
  '.science.unit[].symbol',
  '.system.directory_path',
  '.system.mime_type',
]);

/**
 * A set of locale data paths whose entries are affixes that are concatenated onto another value,
 * so the surrounding whitespace is part of the data rather than a mistake.
 */
const ignoredWhitespaceData = new Set([
  '.location.building_number',
  '.location.city_suffix',
  '.location.street_suffix',
]);

function untrimmedEntries(data: unknown, path: string = ''): string[] {
  if (ignoredWhitespaceData.has(path)) {
    return [];
  } else if (Array.isArray(data)) {
    return data.flatMap((e, i) => untrimmedEntries(e, `${path}[${i}]`));
  } else if (typeof data === 'object' && data != null) {
    return Object.entries(data).flatMap(([key, entry]) =>
      untrimmedEntries(entry, `${path}.${key}`)
    );
  } else if (typeof data === 'string' && data !== data.trim()) {
    return [`${path}: ${JSON.stringify(data)}`];
  }

  return [];
}

/**
 * Matches invisible control (`Cc`) and format (`Cf`) characters,
 * except for those that are legitimately part of the data:
 * - `\n` separates the lines of a postal address.
 * - U+200C ZERO WIDTH NON-JOINER is part of the spelling of some languages, e.g. Persian.
 * - U+200D ZERO WIDTH JOINER combines emoji into a single glyph.
 */
const invisibleCharacterPattern = /(?![\n\u200C\u200D])[\p{Cc}\p{Cf}]/gu;

function invisibleCharacterEntries(data: unknown, path: string = ''): string[] {
  if (Array.isArray(data)) {
    return data.flatMap((e, i) =>
      invisibleCharacterEntries(e, `${path}[${i}]`)
    );
  } else if (typeof data === 'object' && data != null) {
    return Object.entries(data).flatMap(([key, entry]) =>
      invisibleCharacterEntries(entry, `${path}.${key}`)
    );
  } else if (typeof data === 'string') {
    const codePoints = [...data.matchAll(invisibleCharacterPattern)].map(
      ([character]) =>
        `U+${character.codePointAt(0)?.toString(16).toUpperCase().padStart(4, '0')}`
    );
    if (codePoints.length > 0) {
      return [`${path}: ${JSON.stringify(data)} (${codePoints.join(', ')})`];
    }
  }

  return [];
}

/**
 * Matches a word, a run of letters and their combining marks.
 */
const wordPattern = /[\p{L}\p{M}]+/gu;

/**
 * Matches the scripts whose letters look alike: a word that mixes them
 * almost always holds a lookalike letter from the wrong keyboard,
 * e.g. a Latin `j` in a Cyrillic word.
 */
const lookalikeScriptPatterns = [
  /\p{Script=Latin}/u,
  /\p{Script=Cyrillic}/u,
  /\p{Script=Greek}/u,
];

function mixedScriptEntries(data: unknown, path: string = ''): string[] {
  if (Array.isArray(data)) {
    return data.flatMap((e, i) => mixedScriptEntries(e, `${path}[${i}]`));
  } else if (typeof data === 'object' && data != null) {
    return Object.entries(data).flatMap(([key, entry]) =>
      mixedScriptEntries(entry, `${path}.${key}`)
    );
  } else if (typeof data === 'string') {
    const words = [...data.matchAll(wordPattern)]
      .map(([word]) => word)
      .filter(
        (word) =>
          lookalikeScriptPatterns.filter((pattern) => pattern.test(word))
            .length > 1
      );
    if (words.length > 0) {
      return [`${path}: ${JSON.stringify(data)} (${words.join(', ')})`];
    }
  }

  return [];
}

function uniqueCharacters(data: string | string[]): string[] {
  return [...new Set(data)];
}

function allCharacters(data: unknown, path: string = ''): string[] {
  if (ignoredCharacterData.has(path)) {
    return [];
  } else if (Array.isArray(data)) {
    return uniqueCharacters(data.flatMap((e) => allCharacters(e, `${path}[]`)));
  } else if (typeof data === 'object' && data != null) {
    return uniqueCharacters(
      Object.entries(data).flatMap(([key, entry]) =>
        allCharacters(entry, `${path}.${key}`)
      )
    );
  } else if (typeof data === 'string') {
    return uniqueCharacters(
      data
        .replaceAll(/{{(?:[^{]|{(?!{))*?}}/g, '') // remove placeholders
        .replaceAll(/\d+/g, '') // remove numbers
        .replaceAll('\n', '') // remove newlines
    );
  }

  return [];
}

describe('locale-data', () => {
  checkLocaleData(allLocales);

  it.each(Object.entries(allLocales))(
    '%s should not have entries with leading or trailing whitespace',
    (_, data) => {
      expect(untrimmedEntries(data)).toEqual([]);
    }
  );

  it.each(Object.entries(allLocales))(
    '%s should not have entries with invisible control characters',
    (_, data) => {
      expect(invisibleCharacterEntries(data)).toEqual([]);
    }
  );

  it.each(Object.entries(allLocales))(
    '%s should not have words that mix Latin, Cyrillic, or Greek letters',
    (_, data) => {
      expect(mixedScriptEntries(data)).toEqual([]);
    }
  );

  // This test exists to keep track of the characters used in each locale.
  // It doesn't matter if new characters are added as long as they belong to that language.
  it('should only have known characters', () => {
    const characterSets = Object.fromEntries(
      Object.entries(allLocales).map(([locale, data]) => [
        locale,
        allCharacters(data).toSorted().join(''),
      ])
    );
    expect(characterSets).toMatchSnapshot();
  });

  // The Urdu month and weekday names had dropped letters (e.g. "اتور" for "اتوار").
  // Reference: CLDR `ur` wide names (Intl.DateTimeFormat('ur') in Node 24).
  it('ur date names should match the CLDR names', () => {
    expect(allLocales.ur.date?.month?.wide?.toSorted()).toEqual(
      [
        'جنوری',
        'فروری',
        'مارچ',
        'اپریل',
        'مئی',
        'جون',
        'جولائی',
        'اگست',
        'ستمبر',
        'اکتوبر',
        'نومبر',
        'دسمبر',
      ].toSorted()
    );
    expect(allLocales.ur.date?.weekday?.wide?.toSorted()).toEqual(
      ['اتوار', 'پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ'].toSorted()
    );
  });
});
