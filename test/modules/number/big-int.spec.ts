import { expect, it } from 'vitest';
import { FakerError, SimpleFaker, faker } from '../../../src';
import { fakeNumberBigInt } from '../../../src/modules/number/big-int';
import { RANDOMIZER_MAX_VALUE } from '../../support/randomizers';
import { testsFor } from '../../support/tests-for';

testsFor(fakeNumberBigInt, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with number value', 42)
      .capture('with string value', '69')
      .capture('with boolean value', true)
      .capture('with bigint value', 123n)
      .capture('with options', { min: -42, max: 69 })
      .capture('with multipleOf', { multipleOf: 7919n })
      .capture('with big options', {
        min: 6135715171537515454317351n,
        max: 32465761264574654845432354n,
      });
  },
  seeded: (fakerCore) => {
    it('should generate a bigInt value', () => {
      const generateBigInt = fakeNumberBigInt(fakerCore);
      expect(generateBigInt).toBeTypeOf('bigint');
    });

    it('should generate a big bigInt value with low delta', () => {
      const generateBigInt = fakeNumberBigInt(fakerCore, {
        min: 999999999n,
        max: 1000000000n,
      });
      expect(generateBigInt).toBeTypeOf('bigint');
      expect(generateBigInt).toBeGreaterThanOrEqual(999999999n);
      expect(generateBigInt).toBeLessThanOrEqual(1000000000n);
    });

    it('should return a random bigint given a maximum value as BigInt', () => {
      const generateBigInt = fakeNumberBigInt(fakerCore, 10n);
      expect(generateBigInt).toBeGreaterThanOrEqual(0n);
      expect(generateBigInt).toBeLessThanOrEqual(10n);
    });

    it('should return a random bigint given a maximum value as Object', () => {
      const generateBigInt = fakeNumberBigInt(fakerCore, { max: 10n });
      expect(generateBigInt).toBeGreaterThanOrEqual(0n);
      expect(generateBigInt).toBeLessThanOrEqual(10n);
    });

    it('should return a random bigint given a maximum value of 0', () => {
      expect(fakeNumberBigInt(fakerCore, { max: 0n })).toBe(0n);
    });

    it('should return a random bigint given a negative bigint minimum and maximum value of 0', () => {
      const generateBigInt = fakeNumberBigInt(fakerCore, {
        min: -100n,
        max: 0n,
      });
      expect(generateBigInt).toBeGreaterThanOrEqual(-100n);
      expect(generateBigInt).toBeLessThanOrEqual(0n);
    });

    it('should return a random bigint between a range', () => {
      const randomBigInt = fakeNumberBigInt(fakerCore, { min: 22, max: 33 });
      expect(randomBigInt).toBeGreaterThanOrEqual(22);
      expect(randomBigInt).toBeLessThanOrEqual(33);
    });

    it('should return a random bigint for a very large range', () => {
      const randomBigInt = fakeNumberBigInt(fakerCore, {
        min: 0n,
        max: 10000000000000000000000n,
      });
      expect(randomBigInt).toBeGreaterThanOrEqual(0n);
      expect(randomBigInt).toBeLessThanOrEqual(10000000000000000000000n);
    });

    it('should return every value in a small range equally often', () => {
      faker.seed(42);
      const counts = Array.from({ length: 6 }, () => 0);
      for (let i = 0; i < 6000; i++) {
        counts[Number(fakeNumberBigInt(fakerCore, { min: 1n, max: 6n })) - 1]++;
      }

      for (const count of counts) {
        expect(count).toBeGreaterThan(900);
        expect(count).toBeLessThan(1100);
      }
    });

    it('should return when the randomizer only gives high values', () => {
      const highFaker = new SimpleFaker({
        randomizer: RANDOMIZER_MAX_VALUE,
      });

      expect(highFaker.number.bigInt({ min: 1n, max: 6n })).toBe(6n);
    });

    it('should not mutate the input object', () => {
      const input: {
        min?: bigint;
        max?: bigint;
        otherProperty: string;
      } = Object.freeze({
        min: 1n,
        otherProperty: 'hello darkness my old friend',
      });

      expect(() => fakeNumberBigInt(fakerCore, input)).not.toThrow();
    });

    it('should throw when min > max', () => {
      const min = 10000n;
      const max = 999n;

      expect(() => {
        fakeNumberBigInt(fakerCore, { min, max });
      }).toThrow(
        new FakerError(`Max ${max} should be larger than min ${min}.`)
      );
    });

    it('should generate a random bigint with a given multipleOf of 1n', () => {
      const generateBigInt = fakeNumberBigInt(fakerCore, { multipleOf: 1n });
      expect(generateBigInt).toBeTypeOf('bigint');
    });

    it('should generate a random bigint with a given multipleOf of 7919n', () => {
      const generateBigInt = fakeNumberBigInt(fakerCore, { multipleOf: 7919n });
      expect(generateBigInt).toBeTypeOf('bigint');
      expect(generateBigInt % 7919n).toBe(0n);
    });

    it('should generate a random bigint with a given max value less than multipleOf', () => {
      const generatedBigInt = fakeNumberBigInt(fakerCore, {
        max: 10n,
        multipleOf: 20n,
      });
      expect(generatedBigInt).toBeTypeOf('bigint');
      expect(generatedBigInt % 20n).toBe(0n);
    });

    it('should generate a suitable bigint value between negative min and max', () => {
      const generateBigInt = fakeNumberBigInt(fakerCore, {
        min: -9,
        max: 0,
        multipleOf: 5,
      });
      expect(generateBigInt).toBeTypeOf('bigint');
      expect(generateBigInt % 5n).toBe(0n);
    });

    it('should generate a suitable bigint value between negative min and negative max', () => {
      const generateBigInt = fakeNumberBigInt(fakerCore, {
        min: -9,
        max: -1,
        multipleOf: 5,
      });
      expect(generateBigInt).toBeTypeOf('bigint');
      expect(generateBigInt).toBe(-5n);
    });

    it('should generate a suitable bigint value between negative min and negative max (edge case)', () => {
      const generateBigInt = fakeNumberBigInt(fakerCore, {
        min: -9,
        max: -1,
        multipleOf: 9,
      });
      expect(generateBigInt).toBeTypeOf('bigint');
      expect(generateBigInt).toBe(-9n);
    });

    it('should return inclusive positive min/max value', () => {
      const positive4 = 4n;
      const positive5 = 5n;
      let foundPositive4 = false;
      let foundPositive5 = false;

      for (let iter = 0; iter < 1000; iter++) {
        const actual = fakeNumberBigInt(fakerCore, {
          min: positive4,
          max: positive5,
        });

        if (actual === positive4) {
          foundPositive4 = true;
        } else if (actual === positive5) {
          foundPositive5 = true;
        }

        expect(actual).toBeTypeOf('bigint');
        expect(actual).toBeGreaterThanOrEqual(positive4);
        expect(actual).toBeLessThanOrEqual(positive5);

        if (foundPositive4 && foundPositive5) {
          break;
        }
      }

      expect(foundPositive4).toBeTruthy();
      expect(foundPositive5).toBeTruthy();
    });

    it('should return inclusive negative min/max value', () => {
      const negative4 = -4n;
      const negative5 = -5n;
      let foundNegative4 = false;
      let foundNegative5 = false;

      for (let iter = 0; iter < 1000; iter++) {
        const actual = fakeNumberBigInt(fakerCore, {
          min: negative5,
          max: negative4,
        });

        if (actual === negative4) {
          foundNegative4 = true;
        } else if (actual === negative5) {
          foundNegative5 = true;
        }

        expect(actual).toBeTypeOf('bigint');
        expect(actual).toBeGreaterThanOrEqual(negative5);
        expect(actual).toBeLessThanOrEqual(negative4);

        if (foundNegative4 && foundNegative5) {
          break;
        }
      }

      expect(foundNegative4).toBeTruthy();
      expect(foundNegative5).toBeTruthy();
    });

    it('should throw for non-positive multipleOf', () => {
      expect(() => fakeNumberBigInt(fakerCore, { multipleOf: 0n })).toThrow(
        new FakerError('multipleOf should be greater than 0.')
      );
    });

    it('should throw if there is no suitable bigint value between min and max', () => {
      expect(() =>
        fakeNumberBigInt(fakerCore, { min: 6, max: 9, multipleOf: 5 })
      ).toThrow(
        new FakerError('No suitable bigint value between 6 and 9 found.')
      );
    });

    it('should throw if there is no suitable bigint value between same min and max', () => {
      expect(() =>
        fakeNumberBigInt(fakerCore, { min: 1, max: 1, multipleOf: 5 })
      ).toThrow(
        new FakerError('No suitable bigint value between 1 and 1 found.')
      );
    });
  },
});
