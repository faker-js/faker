import { expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { FakerError } from '../../../src/errors/faker-error';
import { fakeNumberInt } from '../../../src/modules/number/int';
import { DISTRIBUTOR_MAX_VALUE } from '../../support/distributors';
import {
  RANDOMIZER_MAX_VALUE,
  RANDOMIZER_MIN_VALUE,
} from '../../support/randomizers';
import { testsFor } from '../../support/tests-for';

testsFor(fakeNumberInt, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with value', 1)
      .capture('with options', { min: 0, max: 10 });
  },
  seeded: (fakerCore) => {
    it('should return an integer between 0 and Number.MAX_SAFE_INTEGER (inclusive) by default', () => {
      const actual = fakeNumberInt(fakerCore);

      expect(actual).toBeTypeOf('number');
      expect(actual).toSatisfy(Number.isInteger);

      expect(actual).toBeGreaterThanOrEqual(0);
      expect(actual).lessThanOrEqual(Number.MAX_SAFE_INTEGER);
    });

    it('should return an even integer', () => {
      const actual = fakeNumberInt(fakerCore, { multipleOf: 2 });

      expect(actual).toBeTypeOf('number');
      expect(actual).toSatisfy(Number.isInteger);
      expect(actual).toSatisfy((x: number) => x % 2 === 0);
      expect(actual).toBeGreaterThanOrEqual(0);
      expect(actual).toBeLessThanOrEqual(Number.MAX_SAFE_INTEGER);
    });

    it('provides numbers with a given multipleOf of 10 with exclusive ends', () => {
      const results = [
        ...new Set(
          Array.from({ length: 100 }, () =>
            fakeNumberInt(fakerCore, {
              min: 12,
              max: 37,
              multipleOf: 10,
            })
          )
        ),
      ].toSorted();

      expect(results).toEqual([20, 30]);
    });

    it('provides numbers with a given multipleOf of 10 with inclusive ends', () => {
      const results = [
        ...new Set(
          Array.from({ length: 100 }, () =>
            fakeNumberInt(fakerCore, {
              min: 10,
              max: 50,
              multipleOf: 10,
            })
          )
        ),
      ].toSorted();

      expect(results).toEqual([10, 20, 30, 40, 50]);
    });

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
    ])('throws for non-finite bounds %o', (input, message) => {
      expect(() => fakeNumberInt(fakerCore, input)).toThrow(
        new FakerError(message)
      );
    });

    it('throws for float multipleOf', () => {
      const input = {
        min: 0,
        max: 10,
        multipleOf: 0.1,
      };

      expect(() => fakeNumberInt(fakerCore, input)).toThrow(
        new FakerError('multipleOf should be an integer.')
      );
    });

    it('throws for negative multipleOf', () => {
      const input = {
        min: -10,
        max: 10,
        multipleOf: -1,
      };

      expect(() => fakeNumberInt(fakerCore, input)).toThrow(
        new FakerError('multipleOf should be greater than 0.')
      );
    });

    it('throws for impossible multipleOf', () => {
      const input = {
        min: 11,
        max: 19,
        multipleOf: 10,
      };

      expect(() => fakeNumberInt(fakerCore, input)).toThrow(
        new FakerError('No suitable integer value between 11 and 19 found.')
      );
    });

    it('throws for impossible multipleOf where min=max', () => {
      const input = {
        min: 11,
        max: 11,
        multipleOf: 10,
      };

      expect(() => fakeNumberInt(fakerCore, input)).toThrow(
        new FakerError('No suitable integer value between 11 and 11 found.')
      );
    });

    it('should return a random number given a maximum value as Number', () => {
      const actual = fakeNumberInt(fakerCore, 10);

      expect(actual).toBeTypeOf('number');
      expect(actual).toSatisfy(Number.isInteger);

      expect(actual).toBeGreaterThanOrEqual(0);
      expect(actual).toBeLessThanOrEqual(10);
    });

    it('should return a random number given a maximum value as Object', () => {
      const actual = fakeNumberInt(fakerCore, { max: 10 });

      expect(actual).toBeTypeOf('number');
      expect(actual).toSatisfy(Number.isInteger);

      expect(actual).toBeGreaterThanOrEqual(0);
      expect(actual).toBeLessThanOrEqual(10);
    });

    it('should return a random number given a maximum value of 0', () => {
      const actual = fakeNumberInt(fakerCore, { max: 0 });

      expect(actual).toBe(0);
    });

    it('should return a random number given a negative number minimum and maximum value of 0', () => {
      const actual = fakeNumberInt(fakerCore, { min: -100, max: 0 });

      expect(actual).toBeTypeOf('number');
      expect(actual).toSatisfy(Number.isInteger);

      expect(actual).toBeGreaterThanOrEqual(-100);
      expect(actual).toBeLessThanOrEqual(0);
    });

    it('should return a random number between a range', () => {
      for (let i = 0; i < 100; i++) {
        const actual = fakeNumberInt(fakerCore, { min: 22, max: 33 });

        expect(actual).toBeTypeOf('number');
        expect(actual).toSatisfy(Number.isInteger);

        expect(actual).toBeGreaterThanOrEqual(22);
        expect(actual).toBeLessThanOrEqual(33);
      }
    });

    it('should return inclusive negative max value', () => {
      let foundNegative4 = false;
      let foundNegative5 = false;

      for (let iter = 0; iter < 1000; iter++) {
        const actual = fakeNumberInt(fakerCore, { min: -5, max: -4 });

        if (actual === -4) {
          foundNegative4 = true;
        } else if (actual === -5) {
          foundNegative5 = true;
        }

        expect(actual).toBeTypeOf('number');
        expect(actual).toSatisfy(Number.isInteger);

        expect(actual).toBeGreaterThanOrEqual(-5);
        expect(actual).toBeLessThanOrEqual(-4);

        if (foundNegative4 && foundNegative5) {
          break;
        }
      }

      expect(foundNegative4).toBeTruthy();
      expect(foundNegative5).toBeTruthy();
    });

    it('should not mutate the input object', () => {
      const input: {
        min?: number;
        max?: number;
        precision?: number;
        otherProperty: string;
      } = Object.freeze({
        min: 1,
        precision: 1,
        otherProperty: 'hello darkness my old friend',
      });

      expect(() => fakeNumberInt(fakerCore, input)).not.toThrow();
    });

    it('should throw when min > max', () => {
      const min = 10;
      const max = 9;

      expect(() => {
        fakeNumberInt(fakerCore, { min, max });
      }).toThrow(
        new FakerError(`Max ${max} should be greater than min ${min}.`)
      );
    });

    it('should throw when there is no integer between min and max', () => {
      expect(() => {
        fakeNumberInt(fakerCore, { min: 2.1, max: 2.9 });
      }).toThrow(
        new FakerError(`No suitable integer value between 2.1 and 2.9 found.`)
      );
    });

    it('should generate a number based on the provided distributor', () => {
      let distributorCall = 0;
      const distributor = () => (distributorCall++ % 4 === 0 ? 0.999 : 0);
      const results = Array.from({ length: 10 }, () => 0);
      for (let i = 0; i < 1000; i++) {
        results[fakeNumberInt(fakerCore, { max: 9, distributor })]++;
      }

      expect(results).toEqual([750, 0, 0, 0, 0, 0, 0, 0, 0, 250]);
    });

    it('should not round past the upper bound with an offset range', () => {
      const nearOne = DISTRIBUTOR_MAX_VALUE;

      expect(
        fakeNumberInt(fakerCore, { min: 1, max: 2, distributor: nearOne })
      ).toBe(2);
      expect(
        fakeNumberInt(fakerCore, {
          min: 10,
          max: 101,
          multipleOf: 3,
          distributor: nearOne,
        })
      ).toBe(99);
      expect(
        fakeNumberInt(fakerCore, {
          min: Number.MAX_SAFE_INTEGER - 1,
          max: Number.MAX_SAFE_INTEGER,
          distributor: nearOne,
        })
      ).toBe(Number.MAX_SAFE_INTEGER);
    });
  },

  manual: () => {
    it('should be able to return 0', () => {
      const fakerCore = createFakerCore({
        randomizer: RANDOMIZER_MIN_VALUE,
      });
      const actual = fakeNumberInt(fakerCore);

      expect(actual).toBe(0);
    });

    it('should be able to return MAX_SAFE_INTEGER', () => {
      const fakerCore = createFakerCore({
        randomizer: RANDOMIZER_MAX_VALUE,
      });
      const actual = fakeNumberInt(fakerCore);

      expect(actual).toBe(Number.MAX_SAFE_INTEGER);
    });
  },
});
