import { expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { FakerError } from '../../../src/errors/faker-error';
import { fakeNumberFloat } from '../../../src/modules/number/float';
import { DISTRIBUTOR_MAX_VALUE } from '../../support/distributors';
import { MERSENNE_MAX_VALUE } from '../../support/mersenne-values';
import {
  RANDOMIZER_MAX_VALUE,
  RANDOMIZER_MIN_VALUE,
} from '../../support/randomizers';
import { testsFor } from '../../support/tests-for';
import { times } from '../../support/times';

function isFloat(value: number): boolean {
  return value % 1 !== 0;
}

testsFor(fakeNumberFloat, {
  snapshots: (registry) => {
    registry
      .capture('with plain number', 4)
      .capture('with min', { min: -42 })
      .capture('with max', { max: 69 })
      .capture('with min and max', { min: -42, max: 69 })
      .capture('with min, max and fractionDigits', {
        min: -42,
        max: 69,
        fractionDigits: 4,
      })
      .capture('with min, max and multipleOf', {
        min: -42,
        max: 69,
        multipleOf: 0.0001,
      });
  },
  seeded: (fakerCore) => {
    it('should return a float between 0 and 1 (inclusive) by default', () => {
      const actual = fakeNumberFloat(fakerCore);

      expect(actual).toBeTypeOf('number');
      expect(actual).toSatisfy(isFloat);

      expect(actual).toBeGreaterThanOrEqual(0);
      expect(actual).toBeLessThanOrEqual(1);
    });

    it('should return a random float with given max', () => {
      const actual = fakeNumberFloat(fakerCore, 3);

      expect(actual).toBeTypeOf('number');
      expect(actual).toSatisfy(isFloat);

      expect(actual).toBeGreaterThanOrEqual(0);
      expect(actual).toBeLessThanOrEqual(3);
    });

    it('should return a random number given a max value of 10', () => {
      const actual = fakeNumberFloat(fakerCore, { max: 10 });

      expect(actual).toBeTypeOf('number');
      expect(actual).toSatisfy(isFloat);

      expect(actual).toBeGreaterThanOrEqual(0);
      expect(actual).toBeLessThanOrEqual(10);
    });

    it('should return 0 given a max value of 0', () => {
      expect(fakeNumberFloat(fakerCore, { max: 0 })).toBe(0);
    });

    it('should return a random number given a negative number min and max value of 0', () => {
      const actual = fakeNumberFloat(fakerCore, { min: -100, max: 0 });

      expect(actual).toBeTypeOf('number');
      expect(actual).toSatisfy(isFloat);

      expect(actual).toBeGreaterThanOrEqual(-100);
      expect(actual).toBeLessThanOrEqual(0);
    });

    it('should return a random number between a range', () => {
      for (let i = 0; i < 5; i++) {
        const actual = fakeNumberFloat(fakerCore, { min: 22, max: 33 });

        expect(actual).toBeTypeOf('number');
        expect(actual).toSatisfy(isFloat);

        expect(actual).toBeGreaterThanOrEqual(22);
        expect(actual).toBeLessThanOrEqual(33);
      }
    });

    it('provides numbers with a given multipleOf of 0.5 steps', () => {
      const results = [
        ...new Set(
          Array.from({ length: 50 }, () =>
            fakeNumberFloat(fakerCore, {
              min: 0,
              max: 1.5,
              multipleOf: 0.5,
            })
          )
        ),
      ].toSorted();

      expect(results).toEqual([0, 0.5, 1, 1.5]);
    });

    it('provides exact multiples of a decimal multipleOf within the bounds', () => {
      const results = [
        ...new Set(
          Array.from({ length: 100 }, () =>
            fakeNumberFloat(fakerCore, {
              min: 0.9,
              max: 1.8,
              multipleOf: 0.3,
            })
          )
        ),
      ].toSorted();

      expect(results).toEqual([0.9, 1.2, 1.5, 1.8]);
    });

    it('keeps bounds reachable when they have more decimals than multipleOf', () => {
      const results = [
        ...new Set(
          Array.from({ length: 100 }, () =>
            fakeNumberFloat(fakerCore, {
              min: 1.1,
              max: 1.3,
              multipleOf: 0.05,
            })
          )
        ),
      ].toSorted();

      expect(results).toEqual([1.1, 1.15, 1.2, 1.25, 1.3]);
    });

    it('keeps Math.PI as a bound when multipleOf is a decimal', () => {
      const results = Array.from({ length: 100 }, () =>
        fakeNumberFloat(fakerCore, {
          min: Math.PI,
          max: 3.3,
          multipleOf: 0.05,
        })
      );

      expect(results.every((r) => [3.15, 3.2, 3.25, 3.3].includes(r))).toBe(
        true
      );
    });

    it('handles a multipleOf written in exponent notation', () => {
      const actual = fakeNumberFloat(fakerCore, {
        min: 0.0000003,
        max: 0.0000003,
        multipleOf: 3e-7,
      });

      expect(actual).toBe(0.0000003);
    });

    it('should not round a constrained float past its upper bound', () => {
      expect(
        fakeNumberFloat(fakerCore, {
          min: 0.5,
          max: 1,
          multipleOf: 0.5,
          distributor: DISTRIBUTOR_MAX_VALUE,
        })
      ).toBe(1);
    });

    it.each(times(100))(
      'provides numbers with an exact fractional digits',
      () => {
        const actual = fakeNumberFloat(fakerCore, {
          min: 0.5,
          max: 0.99,
          fractionDigits: 2,
        });

        expect(actual).toBe(Number(actual.toFixed(2)));
      }
    );

    it.each([
      [{ min: Number.NaN, max: 10 }, 'Min NaN should be a finite number.'],
      [
        { min: Number.NEGATIVE_INFINITY, max: 10 },
        'Min -Infinity should be a finite number.',
      ],
      [{ min: 0, max: Number.NaN }, 'Max NaN should be a finite number.'],
      [
        { min: 0, max: Number.POSITIVE_INFINITY },
        'Max Infinity should be a finite number.',
      ],
      [{ multipleOf: Number.NaN }, 'multipleOf should be a finite number.'],
      [
        { multipleOf: Number.POSITIVE_INFINITY },
        'multipleOf should be a finite number.',
      ],
    ])('throws for non-finite bounds %o', (input, message) => {
      expect(() => fakeNumberFloat(fakerCore, input)).toThrow(
        new FakerError(message)
      );
    });

    it('throws an error if fractionDigits and multipleOf is provided at the same time', () => {
      expect(() =>
        fakeNumberFloat(fakerCore, {
          min: 0,
          max: 10,
          multipleOf: 0.25,
          fractionDigits: 6,
        })
      ).toThrow(
        new FakerError(
          'multipleOf and fractionDigits cannot be set at the same time.'
        )
      );
    });

    it('throws an error for non integer fractionDigits numbers', () => {
      expect(() =>
        fakeNumberFloat(fakerCore, { fractionDigits: 1.337 })
      ).toThrow(new FakerError('fractionDigits should be an integer.'));
    });

    it('throws an error for negative fractionDigits', () => {
      expect(() => fakeNumberFloat(fakerCore, { fractionDigits: -2 })).toThrow(
        new FakerError('fractionDigits should be greater than or equal to 0.')
      );
    });

    it('throws an error for multipleOf 0', () => {
      expect(() => fakeNumberFloat(fakerCore, { multipleOf: 0 })).toThrow(
        new FakerError('multipleOf should be greater than 0.')
      );
    });

    it('throws an error for negative multipleOf', () => {
      expect(() => fakeNumberFloat(fakerCore, { multipleOf: -0.01 })).toThrow(
        new FakerError('multipleOf should be greater than 0.')
      );
    });

    it('throws for impossible multipleOf', () => {
      const input = {
        min: 11,
        max: 19,
        multipleOf: 10,
      };

      expect(() => fakeNumberFloat(fakerCore, input)).toThrow(
        new FakerError(
          'No suitable float value between 11 and 19 that is a multiple of 10 found.'
        )
      );
    });

    it('throws for impossible multipleOf where min=max', () => {
      const input = {
        min: 11,
        max: 11,
        multipleOf: 10,
      };

      expect(() => fakeNumberFloat(fakerCore, input)).toThrow(
        new FakerError(
          'No suitable float value between 11 and 11 that is a multiple of 10 found.'
        )
      );
    });

    it('throws for impossible decimal multipleOf with the given bounds', () => {
      const input = {
        min: 1.11,
        max: 1.14,
        multipleOf: 0.05,
      };

      expect(() => fakeNumberFloat(fakerCore, input)).toThrow(
        new FakerError(
          'No suitable float value between 1.11 and 1.14 that is a multiple of 0.05 found.'
        )
      );
    });

    it('keeps the integer error as the cause for impossible decimal multipleOf', () => {
      let error: unknown;
      try {
        fakeNumberFloat(fakerCore, { min: 1.11, max: 1.14, multipleOf: 0.05 });
      } catch (error_) {
        error = error_;
      }

      expect(error).toBeInstanceOf(FakerError);
      expect((error as FakerError).cause).toBeInstanceOf(FakerError);
    });

    it('should not modify the input object', () => {
      expect(() =>
        fakeNumberFloat(fakerCore, Object.freeze({ min: 1, max: 2 }))
      ).not.toThrow();
    });

    it('should throw when min > max', () => {
      const min = 10;
      const max = 9;

      expect(() => {
        fakeNumberFloat(fakerCore, { min, max });
      }).toThrow(
        new FakerError(`Max ${max} should be greater than min ${min}.`)
      );
    });

    it('should generate a number based on the provided distributor', () => {
      let distributorCall = 0;
      const distributor = () => (distributorCall++ % 4 === 0 ? 0.999 : 0);
      const results = Array.from({ length: 10 }, () => 0);
      for (let i = 0; i < 1000; i++) {
        results[
          Math.floor(fakeNumberFloat(fakerCore, { max: 10, distributor }))
        ]++;
      }

      expect(results).toEqual([750, 0, 0, 0, 0, 0, 0, 0, 0, 250]);
    });
  },

  manual: () => {
    it('should be able to return 0', () => {
      const fakerCore = createFakerCore({
        randomizer: RANDOMIZER_MIN_VALUE,
      });
      const actual = fakeNumberFloat(fakerCore);

      expect(actual).toBe(0);
    });

    it('should be able to return almost 1', () => {
      const fakerCore = createFakerCore({
        randomizer: RANDOMIZER_MAX_VALUE,
      });
      const actual = fakeNumberFloat(fakerCore);

      expect(actual).toBe(MERSENNE_MAX_VALUE);
    });
  },
});
