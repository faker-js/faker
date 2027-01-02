import type { FakerCore } from '../../core';
import type { Distributor } from '../../distributors/distributor';
import { uniformDistributor } from '../../distributors/uniform';
import { FakerError } from '../../errors/faker-error';
import { fakeNumberInt } from './int';

/**
 * Returns a single random floating-point number, by default between `0.0` and `1.0`. To change the range, pass a `min` and `max` value. To limit the number of decimal places, pass a `multipleOf` or `fractionDigits` parameter.
 *
 * @param fakerCore The FakerCore to use.
 * @param options Upper bound or options object.
 * @param options.min Lower bound for generated number, inclusive. Defaults to `0.0`.
 * @param options.max Upper bound for generated number, exclusive, unless `multipleOf` or `fractionDigits` are passed. Defaults to `1.0`.
 * @param options.multipleOf The generated number will be a multiple of this parameter. Only one of `multipleOf` or `fractionDigits` should be passed.
 * @param options.fractionDigits The maximum number of digits to appear after the decimal point, for example `2` will round to 2 decimal points. Only one of `multipleOf` or `fractionDigits` should be passed.
 * @param options.distributor A function to determine the distribution of generated values. Defaults to `uniformDistributor()`.
 *
 * @throws {FakerError} When `min` is greater than `max`.
 * @throws {FakerError} When `min`, `max`, or `multipleOf` is not a finite number.
 * @throws {FakerError} When `multipleOf` is not a positive number.
 * @throws {FakerError} When there is no multiple of `multipleOf` between `min` and `max`.
 * @throws {FakerError} When `fractionDigits` is negative.
 * @throws {FakerError} When `fractionDigits` and `multipleOf` is passed in the same options object.
 *
 * @example
 * fakeNumberFloat(fakerCore) // 0.5688541042618454
 * fakeNumberFloat(fakerCore, 3) // 2.367973240558058
 * fakeNumberFloat(fakerCore, { max: 100 }) // 17.3687307164073
 * fakeNumberFloat(fakerCore, { min: 20, max: 30 }) // 23.94764115102589
 * fakeNumberFloat(fakerCore, { multipleOf: 0.25, min: 0, max:10 }) // 7.75
 * fakeNumberFloat(fakerCore, { fractionDigits: 1 }) // 0.9
 * fakeNumberFloat(fakerCore, { min: 10, max: 100, multipleOf: 0.02 }) // 35.42
 * fakeNumberFloat(fakerCore, { min: 10, max: 100, fractionDigits: 3 }) // 65.716
 * fakeNumberFloat(fakerCore, { min: 10, max: 100, multipleOf: 0.001 }) // 65.716 - same as above
 *
 * @since 11.0.0
 *
 * @experimental
 */
export function fakeNumberFloat(
  fakerCore: FakerCore,
  options:
    | number
    | {
        /**
         * Lower bound for generated number, inclusive.
         *
         * @default 0.0
         */
        min?: number;
        /**
         * Upper bound for generated number, exclusive, unless `multipleOf` or `fractionDigits` are passed.
         *
         * @default 1.0
         */
        max?: number;
        /**
         * The maximum number of digits to appear after the decimal point, for example `2` will round to 2 decimal points. Only one of `multipleOf` or `fractionDigits` should be passed.
         */
        fractionDigits?: number;
        /**
         * The generated number will be a multiple of this parameter. Only one of `multipleOf` or `fractionDigits` should be passed.
         */
        multipleOf?: number;
        /**
         * A function to determine the distribution of generated values.
         *
         * @default uniformDistributor()
         */
        distributor?: Distributor;
      } = {}
): number {
  if (typeof options === 'number') {
    options = {
      max: options,
    };
  }

  const {
    min = 0,
    max = 1,
    fractionDigits,
    multipleOf: originalMultipleOf,
    multipleOf = fractionDigits == null ? undefined : 10 ** -fractionDigits,
    distributor = uniformDistributor(),
  } = options;

  if (!Number.isFinite(min)) {
    throw new FakerError(`Min ${min} should be a finite number.`);
  }

  if (!Number.isFinite(max)) {
    throw new FakerError(`Max ${max} should be a finite number.`);
  }

  if (max < min) {
    throw new FakerError(`Max ${max} should be greater than min ${min}.`);
  }

  if (fractionDigits != null) {
    if (originalMultipleOf != null) {
      throw new FakerError(
        'multipleOf and fractionDigits cannot be set at the same time.'
      );
    }

    if (!Number.isSafeInteger(fractionDigits)) {
      throw new FakerError('fractionDigits should be an integer.');
    }

    if (fractionDigits < 0) {
      throw new FakerError(
        'fractionDigits should be greater than or equal to 0.'
      );
    }
  }

  if (multipleOf != null) {
    if (!Number.isFinite(multipleOf)) {
      throw new FakerError(`multipleOf should be a finite number.`);
    }

    if (multipleOf <= 0) {
      throw new FakerError(`multipleOf should be greater than 0.`);
    }

    // Check if we can easily convert all values to integers to round away any floating-point errors
    // e.g. 1.1 * 100 is 110.00000000000001 => we need to round in order to include the min of 1.1)
    const scale =
      10 **
      Math.max(
        decimalPlaces(min),
        decimalPlaces(max),
        decimalPlaces(multipleOf)
      );
    const scaledStep = Math.round(multipleOf * scale);
    const isExact = Number.isSafeInteger(scaledStep);
    let factor = scale;
    if (!isExact) {
      // Workaround to get integer values for the inverse of all multiples of the form 10^-n
      const logPrecision = Math.log10(multipleOf);
      factor =
        multipleOf < 1 && Number.isSafeInteger(logPrecision)
          ? 10 ** -logPrecision
          : 1 / multipleOf;
    }

    try {
      const tempInt = isExact
        ? fakeNumberInt(fakerCore, {
            min: Math.round(min * factor),
            max: Math.round(max * factor),
            multipleOf: scaledStep,
            distributor,
          })
        : fakeNumberInt(fakerCore, {
            min: min * factor,
            max: max * factor,
            distributor,
          });
      return tempInt / factor;
    } catch (error) {
      if (error instanceof FakerError) {
        // Re-throw to refer to the originally supplied bounds instead of the scaled ones.
        throw new FakerError(
          `No suitable float value between ${min} and ${max} that is a multiple of ${multipleOf} found.`,
          { cause: error }
        );
      }

      throw error;
    }
  }

  const real = distributor(fakerCore.randomizer);
  return real * (max - min) + min;
}

/**
 * Returns the number of decimal places of a finite decimal value (`0.05` → 2,
 * `1e-7` → 7, `Math.PI` → 15), or `Infinity` for values like `1 / 3` that need
 * more than 15 decimal places.
 *
 * @param value The value to inspect.
 */
function decimalPlaces(value: number): number {
  for (let digits = 0; digits <= 15; digits++) {
    const scale = 10 ** digits;
    if (Math.round(value * scale) / scale === value) {
      return digits;
    }
  }

  return Number.POSITIVE_INFINITY;
}
