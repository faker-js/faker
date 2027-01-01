import type { FakerCore } from '../../core';
import { FakerError } from '../../errors/faker-error';
import { fakeDatatypeBoolean } from '../datatype/boolean';
import { fakeNumberInt } from '../number/int';
import { fakeStringAlphanumeric } from '../string/alphanumeric';
import { fakeStringFromCharacters } from '../string/from-characters';
import { fakeHelpersArrayElement } from './array-element';
import { fakeHelpersMultiple } from './multiple';

const BRACE_QUANTIFIER_REGEX = /\{(\d+)(?:,(\d*))?\}/y;

/**
 * Reads the Unicode code point and character starting at `index`.
 *
 * @param source The string to read from.
 * @param index A valid index within `source`.
 */
function readCharAt(
  source: string,
  index: number
): { codePoint: number; char: string } {
  const codePoint = source.codePointAt(index) ?? 0;
  return { codePoint, char: String.fromCodePoint(codePoint) };
}

/**
 * Reads an escape sequence starting at a backslash (`\` plus the following code point, if any).
 *
 * @param source The string to read from.
 * @param index The index of the backslash character.
 */
function readEscapeSequence(
  source: string,
  index: number
): { seq: string; escapedCodePoint?: number } {
  if (index + 1 >= source.length) {
    return { seq: '\\' };
  }

  const { codePoint, char } = readCharAt(source, index + 1);
  return { seq: `\\${char}`, escapedCodePoint: codePoint };
}

/**
 * Checks whether the given Unicode code point is an ASCII letter (`A-Z` or `a-z`).
 *
 * @param code The code point to check.
 */
function isAsciiLetterCode(code: number): boolean {
  return (code >= 65 && code <= 90) || (code >= 97 && code <= 122);
}

/**
 * Appends a code point to a character-class code list, expanding ASCII letters
 * to both uppercase and lowercase when case-insensitive matching is active.
 *
 * @param codes The target array of character codes.
 * @param code The code point to append.
 * @param isCaseInsensitive Whether ASCII letters should include both cases.
 */
function pushCharacterCode(
  codes: number[],
  code: number,
  isCaseInsensitive: boolean
): void {
  if (isCaseInsensitive && isAsciiLetterCode(code)) {
    const upper = code >= 97 ? code - 32 : code;
    const lower = code <= 90 ? code + 32 : code;
    codes.push(upper, lower);
    return;
  }

  codes.push(code);
}

/**
 * Strips leading `^` and trailing unescaped `$` anchors from a `RegExp` source string.
 *
 * @param source The raw `RegExp.prototype.source` string.
 */
function stripRegExpAnchors(source: string): string {
  let start = 0;
  while (start < source.length && source[start] === '^') {
    start++;
  }

  let end = source.length;
  while (end > start && source[end - 1] === '$') {
    let backslashes = 0;
    let pos = end - 2;
    while (pos >= start && source[pos] === '\\') {
      backslashes++;
      pos--;
    }

    if (backslashes % 2 === 1) {
      break;
    }

    end--;
  }

  return source.slice(start, end);
}

/**
 * Matches a `{n}`, `{min,max}`, or `{min,}` quantifier token starting at `index`.
 *
 * @param source The pattern string.
 * @param index The index where `{` starts.
 */
function matchBraceQuantifier(
  source: string,
  index: number
): RegExpExecArray | null {
  BRACE_QUANTIFIER_REGEX.lastIndex = index;
  return BRACE_QUANTIFIER_REGEX.exec(source);
}

/**
 * Returns a random repetition count for a `?`, `*`, or `+` quantifier symbol.
 *
 * @param fakerCore The FakerCore to use.
 * @param symbol Quantifier symbol: `?`, `*`, or `+`.
 */
function getSymbolRepetitions(
  fakerCore: FakerCore,
  symbol: '?' | '*' | '+'
): number {
  switch (symbol) {
    case '?': {
      return fakeDatatypeBoolean(fakerCore) ? 0 : 1;
    }

    case '*': {
      let limit = 1;
      while (fakeDatatypeBoolean(fakerCore)) {
        limit *= 2;
      }

      return fakeNumberInt(fakerCore, { min: 0, max: limit });
    }

    case '+': {
      let limit = 1;
      while (fakeDatatypeBoolean(fakerCore)) {
        limit *= 2;
      }

      return fakeNumberInt(fakerCore, { min: 1, max: limit });
    }
  }
}

/**
 * Reads an optional quantifier immediately following an atom at `index`.
 *
 * @param fakerCore The FakerCore to use.
 * @param source The pattern string.
 * @param index The index immediately after the atom.
 * @param failOnUnknown Whether to throw on unsupported quantifiers.
 *
 * @throws {FakerError} If min value is greater than max value in `{min,max}`.
 * @throws {FakerError} If `failOnUnknown` is `true` and an open-ended or lazy quantifier is encountered.
 */
function readQuantifier(
  fakerCore: FakerCore,
  source: string,
  index: number,
  failOnUnknown: boolean
): { count: number; nextIndex: number } | undefined {
  if (index >= source.length) {
    return undefined;
  }

  const char = source[index];
  if (char === '?' || char === '*' || char === '+') {
    const nextIndex = index + 1;
    if (failOnUnknown && source[nextIndex] === '?') {
      throw new FakerError(
        `Unsupported lazy quantifier "${char}?" at position ${index}.`
      );
    }

    return {
      count: getSymbolRepetitions(fakerCore, char),
      nextIndex,
    };
  }

  if (char === '{') {
    const match = matchBraceQuantifier(source, index);
    if (match == null) {
      return undefined;
    }

    const token = match[0];
    const minStr = match[1];
    const maxStr: string | undefined = match[2];

    if (maxStr === '') {
      if (failOnUnknown) {
        throw new FakerError(
          `Unsupported open-ended quantifier "${token}" at position ${index}.`
        );
      }

      return undefined;
    }

    const nextIndex = index + token.length;
    if (failOnUnknown && source[nextIndex] === '?') {
      throw new FakerError(
        `Unsupported lazy quantifier "${token}?" at position ${index}.`
      );
    }

    const min = Number.parseInt(minStr, 10);
    if (maxStr == null) {
      return { count: min, nextIndex };
    }

    const max = Number.parseInt(maxStr, 10);
    if (min > max) {
      throw new FakerError('Numbers out of order in {} quantifier.');
    }

    return {
      count: fakeNumberInt(fakerCore, { min, max }),
      nextIndex,
    };
  }

  return undefined;
}

/**
 * Parses a bracketed character class `[...]` starting at `startIndex`.
 *
 * @param source The pattern string.
 * @param startIndex The index of the opening `[`.
 * @param isCaseInsensitive Whether ASCII letters should include both cases.
 * @param failOnUnknown Whether to throw on unsupported or malformed character class syntax.
 *
 * @throws {FakerError} If a character range is out of order (e.g. `[z-a]`).
 * @throws {FakerError} If `failOnUnknown` is `true` and the character class is empty, unterminated, or contains an escape sequence.
 */
function parseCharacterClass(
  source: string,
  startIndex: number,
  isCaseInsensitive: boolean,
  failOnUnknown: boolean
): { codes: number[]; nextIndex: number } | undefined {
  let i = startIndex + 1;
  const isNegated = i < source.length && source[i] === '^';
  if (isNegated) {
    i++;
  }

  const bodyStart = i;
  const rangeCodes: number[] = [];
  let closed = false;

  while (i < source.length) {
    const { codePoint, char } = readCharAt(source, i);

    if (char === ']') {
      if (i === bodyStart) {
        if (failOnUnknown) {
          throw new FakerError(
            `Unsupported empty character class at position ${startIndex}.`
          );
        }

        return undefined;
      }

      closed = true;
      i++;
      break;
    }

    if (char === '\\') {
      const { seq, escapedCodePoint } = readEscapeSequence(source, i);
      if (failOnUnknown) {
        throw new FakerError(
          `Unsupported escape sequence "${seq}" inside character class at position ${i}.`
        );
      }

      if (escapedCodePoint !== undefined) {
        pushCharacterCode(rangeCodes, escapedCodePoint, isCaseInsensitive);
      }

      i += seq.length;
      continue;
    }

    const afterChar = i + char.length;
    if (
      afterChar + 1 < source.length &&
      source[afterChar] === '-' &&
      source[afterChar + 1] !== ']'
    ) {
      if (source[afterChar + 1] === '\\') {
        if (failOnUnknown) {
          const { seq } = readEscapeSequence(source, afterChar + 1);
          throw new FakerError(
            `Unsupported escape sequence "${seq}" inside character class at position ${afterChar + 1}.`
          );
        }

        pushCharacterCode(rangeCodes, codePoint, isCaseInsensitive);
        i = afterChar;
        continue;
      }

      const { codePoint: endCodePoint, char: endChar } = readCharAt(
        source,
        afterChar + 1
      );

      if (codePoint > endCodePoint) {
        throw new FakerError('Character range provided is out of order.');
      }

      for (let code = codePoint; code <= endCodePoint; code++) {
        pushCharacterCode(rangeCodes, code, isCaseInsensitive);
      }

      i = afterChar + 1 + endChar.length;
      continue;
    }

    pushCharacterCode(rangeCodes, codePoint, isCaseInsensitive);
    i = afterChar;
  }

  if (!closed) {
    if (failOnUnknown) {
      throw new FakerError(
        `Unterminated character class at position ${startIndex}.`
      );
    }

    return undefined;
  }

  if (isNegated) {
    // Keep only the ASCII digits and letters that are not excluded.
    // Excluded symbols (e.g. a leading dash) and duplicate codes (e.g. from
    // the case insensitive flag) must not end up in the result.
    const excludedCodes = new Set(rangeCodes);
    const allowedCodes: number[] = [];
    for (const [rangeStart, rangeEnd] of [
      [48, 57], // 0-9
      [65, 90], // A-Z
      [97, 122], // a-z
    ]) {
      for (let code = rangeStart; code <= rangeEnd; code++) {
        if (!excludedCodes.has(code)) {
          allowedCodes.push(code);
        }
      }
    }

    return { codes: allowedCodes, nextIndex: i };
  }

  return { codes: rangeCodes, nextIndex: i };
}

/**
 * Generates a string matching the given regex like expressions.
 *
 * This function doesn't provide full support of actual `RegExp`.
 * Bracketed character classes (`[x-y]`, `[^...]`, `[-...]`) are supported, while
 * features such as grouping (`(...)`, `(?:...)`), alternation (`|`), anchors (`^`, `$`,
 * except leading `^` and trailing `$` on `RegExp` inputs), escape sequences (`\d`, `\w`,
 * `\.`, etc.), lazy quantifiers, and open-ended `{min,}` quantifiers are not supported.
 * By default, unsupported tokens are kept as literal characters in the output; pass
 * `{ failOnUnknown: true }` to throw a `FakerError` instead.
 * If you are looking for a library that randomly generates strings based on
 * `RegExp`s, see [randexp.js](https://github.com/fent/randexp.js)
 *
 * Supported patterns:
 * - `x{times}` => Repeat the `x` exactly `times` times.
 * - `x{min,max}` => Repeat the `x` `min` to `max` times.
 * - `[x-y]` => Randomly get a character between `x` and `y` (inclusive).
 * - `[x-y]{times}` => Randomly get a character between `x` and `y` (inclusive) and repeat it `times` times.
 * - `[x-y]{min,max}` => Randomly get a character between `x` and `y` (inclusive) and repeat it `min` to `max` times.
 * - `[^...]` => Randomly get an ASCII number or letter character that is not in the given range. (e.g. `[^0-9]` will get a random non-numeric character).
 * - `[-...]` => Include dashes in the range. Must be placed after the negate character `^` and before any character sets if used (e.g. `[^-0-9]` will not get any numeric characters or dashes).
 * - `/[x-y]/i` => Randomly gets an uppercase or lowercase character between `x` and `y` (inclusive).
 * - `x?` => Randomly decide to include or not include `x`.
 * - `[x-y]?` => Randomly decide to include or not include characters between `x` and `y` (inclusive).
 * - `x*` => Repeat `x` 0 or more times.
 * - `[x-y]*` => Repeat characters between `x` and `y` (inclusive) 0 or more times.
 * - `x+` => Repeat `x` 1 or more times.
 * - `[x-y]+` => Repeat characters between `x` and `y` (inclusive) 1 or more times.
 * - `.` => returns a wildcard ASCII alphanumeric character. Can be combined with quantifiers as well.
 *
 * @param fakerCore The FakerCore to use.
 * @param pattern The template string/RegExp to generate a matching string for.
 * @param options The optional options to use.
 * @param options.failOnUnknown Whether to throw a `FakerError` when encountering unsupported regex tokens instead of returning them literally. Defaults to `false`.
 *
 * @throws {FakerError} If min value is more than max value in quantifier, e.g. `#{10,5}`.
 * @throws {FakerError} If a character range in a character class is out of order, e.g. `[z-a]`.
 * @throws {FakerError} If `failOnUnknown` is `true` and the pattern contains unsupported regex tokens.
 *
 * @example
 * fakeHelpersFromRegExp(fakerCore, '#{5}') // '#####'
 * fakeHelpersFromRegExp(fakerCore, '#{2,9}') // '#######'
 * fakeHelpersFromRegExp(fakerCore, '[1-7]') // '5'
 * fakeHelpersFromRegExp(fakerCore, '#{3}test[1-5]') // '###test3'
 * fakeHelpersFromRegExp(fakerCore, '[0-9a-dmno]') // '5'
 * fakeHelpersFromRegExp(fakerCore, '[^a-zA-Z0-8]') // '9'
 * fakeHelpersFromRegExp(fakerCore, '[a-d0-6]{2,8}') // 'a0dc45b0'
 * fakeHelpersFromRegExp(fakerCore, '[-a-z]{5}') // 'a-zab'
 * fakeHelpersFromRegExp(fakerCore, /[A-Z0-9]{4}-[A-Z0-9]{4}/) // 'BS4G-485H'
 * fakeHelpersFromRegExp(fakerCore, /[A-Z]{5}/i) // 'pDKfh'
 * fakeHelpersFromRegExp(fakerCore, /.{5}/) // '14(#B'
 * fakeHelpersFromRegExp(fakerCore, /Joh?n/) // 'Jon'
 * fakeHelpersFromRegExp(fakerCore, /ABC*DE/) // 'ABDE'
 * fakeHelpersFromRegExp(fakerCore, /bee+p/) // 'beeeeeeeep'
 * fakeHelpersFromRegExp(fakerCore, /^[A-Z]{4}-[0-9]{4}$/, { failOnUnknown: true }) // 'BSGH-4851'
 *
 * @since 11.0.0
 *
 * @experimental
 */
export function fakeHelpersFromRegExp(
  fakerCore: FakerCore,
  pattern: string | RegExp,
  options: {
    /**
     * Whether to throw a `FakerError` when encountering unsupported regex tokens
     * instead of returning them literally.
     *
     * @default false
     */
    failOnUnknown?: boolean;
  } = {}
): string {
  const { failOnUnknown = false } = options;

  let isCaseInsensitive = false;
  let source: string;

  if (pattern instanceof RegExp) {
    isCaseInsensitive = pattern.flags.includes('i');
    source = stripRegExpAnchors(pattern.source);
  } else {
    source = pattern;
  }

  let result = '';
  let i = 0;

  while (i < source.length) {
    const { codePoint, char } = readCharAt(source, i);

    if (char === '\\') {
      const { seq } = readEscapeSequence(source, i);
      if (failOnUnknown) {
        throw new FakerError(
          `Unsupported escape sequence "${seq}" at position ${i}.`
        );
      }

      result += seq;
      i += seq.length;
      continue;
    }

    if (
      char === '(' ||
      char === ')' ||
      char === ']' ||
      char === '|' ||
      char === '^' ||
      char === '$'
    ) {
      if (failOnUnknown) {
        throw new FakerError(`Unsupported token "${char}" at position ${i}.`);
      }

      result += char;
      i++;
      continue;
    }

    if (char === '?' || char === '*' || char === '+') {
      if (failOnUnknown) {
        throw new FakerError(
          `Unsupported standalone quantifier "${char}" at position ${i}.`
        );
      }

      result += char;
      i++;
      continue;
    }

    if (char === '{') {
      const standaloneQuantifier = matchBraceQuantifier(source, i);
      if (standaloneQuantifier != null) {
        const token = standaloneQuantifier[0];
        if (failOnUnknown) {
          throw new FakerError(
            `Unsupported standalone quantifier "${token}" at position ${i}.`
          );
        }

        result += token;
        i += token.length;
        continue;
      }
    }

    if (char === '[') {
      const charClass = parseCharacterClass(
        source,
        i,
        isCaseInsensitive,
        failOnUnknown
      );
      if (charClass == null) {
        result += char;
        i++;
        continue;
      }

      i = charClass.nextIndex;
      const quantifier = readQuantifier(fakerCore, source, i, failOnUnknown);
      const repetitions = quantifier?.count ?? 1;
      if (quantifier) {
        i = quantifier.nextIndex;
      }

      result += fakeHelpersMultiple(
        fakerCore,
        () =>
          String.fromCodePoint(
            fakeHelpersArrayElement(fakerCore, charClass.codes)
          ),
        { count: repetitions }
      ).join('');
      continue;
    }

    i += char.length;
    const quantifier = readQuantifier(fakerCore, source, i, failOnUnknown);
    const repetitions = quantifier?.count ?? 1;
    if (quantifier) {
      i = quantifier.nextIndex;
    }

    if (char === '.') {
      result += fakeStringAlphanumeric(fakerCore, repetitions);
    } else if (isCaseInsensitive && isAsciiLetterCode(codePoint)) {
      result += fakeStringFromCharacters(
        fakerCore,
        [char.toLowerCase(), char.toUpperCase()],
        repetitions
      );
    } else {
      result += char.repeat(repetitions);
    }
  }

  return result;
}
