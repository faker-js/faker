import type { FakerCore } from '../../core';
import { FakerError } from '../../errors/faker-error';
import { fakeHelpersWeightedArrayElement } from '../helpers/weighted-array-element';
import { fakeNumberFloat } from '../number/float';
import { fakeNumberInt } from '../number/int';

/**
 * Returns a weighted random last digit for price generation.
 *
 * @param fakerCore The FakerCore instance to use for generating the last digit.
 */
function lastDigit(fakerCore: FakerCore): number | null {
  return fakeHelpersWeightedArrayElement(fakerCore, [
    { weight: 5, value: 9 },
    { weight: 3, value: 5 },
    { weight: 2, value: null }, // Keep as is
  ]);
}

/**
 * Generates a price between min and max (inclusive).
 * Prices are likely to end in a sequence of 9s or a single 5.
 *
 * @param fakerCore The FakerCore to use.
 * @param options An options object.
 * @param options.min The minimum price. Defaults to `1`.
 * @param options.max The maximum price. Defaults to `1000`.
 * @param options.significantDigits The number of significant digits.
 * This can be used to avoid overly precise prices.
 * e.g. something costing a million would not need all the decimal precision.
 * Must be an integer between 1 and 10.
 * Defaults to `5`.
 *
 * @throws {FakerError} When `min` is greater than `max`.
 * @throws {FakerError} When `significantDigits` is not an integer between 1 and 10.
 *
 * @example
 * fakeCommercePrice(fakerCore) // 828.07
 * fakeCommercePrice(fakerCore, { min: 100 }) // 904.19
 * fakeCommercePrice(fakerCore, { min: 100, max: 200 }) // 154.55
 * fakeCommercePrice(fakerCore, { min: 100, max: 200, significantDigits: 1 }) // 100
 * fakeCommercePrice(fakerCore, { min: 100, max: 200, significantDigits: 2 }) // 190
 * fakeCommercePrice(fakerCore, { min: 100, max: 200, significantDigits: 3 }) // 125
 * fakeCommercePrice(fakerCore, { min: 100, max: 200, significantDigits: 5 }) // 199.99
 *
 * @since 11.0.0
 *
 * @experimental
 */
export function fakeCommercePrice(
  fakerCore: FakerCore,
  options: {
    /**
     * The minimum price.
     *
     * @default 1
     */
    min?: number;
    /**
     * The maximum price.
     *
     * @default 1000
     */
    max?: number;
    /**
     * The number of significant digits.
     * This can be used to avoid overly precise prices.
     * e.g. something costing a million would not need all the decimal precision.
     * Must be an integer between 1 and 10.
     *
     * @default 5
     */
    significantDigits?: number;
  } = {}
): number {
  const { min = 1, max = 1000, significantDigits = 5 } = options;

  if (
    !Number.isSafeInteger(significantDigits) ||
    significantDigits < 1 ||
    significantDigits > 10
  ) {
    throw new FakerError(
      'significantDigits must be an integer between 1 and 10.'
    );
  }

  const value = fakeNumberFloat(fakerCore, { min, max });

  if (value === 0) {
    return 0;
  }

  const exponent =
    Math.floor(Math.log10(Math.abs(value))) - significantDigits + 1;
  const factor = 10 ** exponent;

  const sign = Math.sign(value);
  const scaledDigits = Math.floor(Math.abs(value) / factor);

  let finalDigitsScale = 10;
  let finalDigits = significantDigits > 1 ? lastDigit(fakerCore) : null;
  if (finalDigits === 9) {
    const repeat = fakeNumberInt(fakerCore, {
      min: 0,
      max: significantDigits - 2,
    });
    for (let i = 0; i < repeat; i++) {
      finalDigits = finalDigits * 10 + 9;
      finalDigitsScale *= 10;
    }
  }

  const fixedDigits =
    finalDigits == null
      ? scaledDigits // Keep as is
      : Math.floor(scaledDigits / finalDigitsScale) * finalDigitsScale +
        finalDigits;

  const decimalPlaces = Math.max(0, -exponent);
  const result = Number((sign * fixedDigits * factor).toFixed(decimalPlaces));

  return Math.min(max, Math.max(min, result));
}
