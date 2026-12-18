import { expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { FakerError } from '../../../src/errors/faker-error';
import { fakeDateFuture } from '../../../src/modules/date/future';
import {
  RANDOMIZER_MAX_VALUE,
  RANDOMIZER_MIN_VALUE,
} from '../../support/randomizers';
import { testsFor } from '../../support/tests-for';
import { converterMap, refDate } from './_date-test-utils';

testsFor(fakeDateFuture, {
  snapshots: (registry) => {
    registry
      .capture('with only string refDate', { refDate })
      .capture('with only Date refDate', { refDate: new Date(refDate) })
      .capture('with only number refDate', {
        refDate: new Date(refDate).getTime(),
      })
      .capture('with value numeric', { years: 10, refDate })
      .capture('with value range', { years: { min: 3, max: 12 }, refDate });
  },
  seeded: (fakerCore) => {
    it('should return a date 75 years into the future', () => {
      const today = new Date();
      const yearsUntilMax = 75;
      const yearUntilMax = new Date(today);
      yearUntilMax.setFullYear(yearUntilMax.getFullYear() + yearsUntilMax);

      const actual = fakeDateFuture(fakerCore, { years: yearsUntilMax });

      expect(actual).greaterThan(today);
      expect(actual).lessThanOrEqual(yearUntilMax);
    });

    it('should return a date between 20 and 40 years in the future', () => {
      const today = new Date();
      const yearsUntilMin = 20;
      const yearUntilMin = new Date(today);
      yearUntilMin.setFullYear(yearUntilMin.getFullYear() + yearsUntilMin);

      const yearsUntilMax = 40;
      const yearUntilMax = new Date(today);
      yearUntilMax.setFullYear(yearUntilMax.getFullYear() + yearsUntilMax);

      const actual = fakeDateFuture(fakerCore, {
        years: { min: yearsUntilMin, max: yearsUntilMax },
      });

      expect(actual).greaterThan(today);
      expect(actual).greaterThan(yearUntilMin);
      expect(actual).lessThanOrEqual(yearUntilMax);
    });

    it('should throw an error when years = 0', () => {
      const refDate = new Date();
      expect(() =>
        fakeDateFuture(fakerCore, { years: 0, refDate: refDate.toISOString() })
      ).toThrow(new FakerError('Years must be greater than 0.'));
    });

    it.each([
      0.5,
      { min: 0, max: 1.5 },
      { min: 0.5, max: 2 },
      Number.POSITIVE_INFINITY,
      { min: 1, max: Number.POSITIVE_INFINITY },
      2 ** 53,
    ])(
      'should throw an error when years is not a safe integer (%o)',
      (years) => {
        expect(() => fakeDateFuture(fakerCore, { years })).toThrow(
          new FakerError('Years must be safe integers.')
        );
      }
    );

    it('should throw an error when years.min > years.max', () => {
      const refDate = new Date();
      expect(() =>
        fakeDateFuture(fakerCore, {
          years: { min: 3, max: 2 },
          refDate: refDate.toISOString(),
        })
      ).toThrow(
        new FakerError(
          'The maximum amount of years must be greater than the minimum amount of years.'
        )
      );
    });

    it('should throw an error when years.min = years.max', () => {
      const refDate = new Date();
      expect(() =>
        fakeDateFuture(fakerCore, {
          years: { min: 6, max: 6 },
          refDate: refDate.toISOString(),
        })
      ).toThrow(
        new FakerError(
          'The maximum amount of years must be greater than the minimum amount of years.'
        )
      );
    });

    it.each(converterMap)(
      'should return a date 75 years after the date given',
      (converter) => {
        const refDate = new Date(1880, 11, 9, 10, 0, 0, 0); // set the date beyond the usual calculation (to make sure this is working correctly)

        const actual = fakeDateFuture(fakerCore, {
          years: 75,
          refDate: converter(refDate),
        });

        // date should be after the date given, but before the current time
        expect(actual).greaterThan(refDate);
        expect(actual).lessThan(new Date());
      }
    );

    it.each(['invalid', Number.NaN, new Date(Number.NaN)] as const)(
      'should reject invalid refDates %s',
      (refDate) => {
        expect(() => fakeDateFuture(fakerCore, { refDate })).toThrow(
          new FakerError(`Invalid refDate date: ${refDate.toString()}`)
        );
      }
    );
  },
  manual: () => {
    it('should return a date between 20 and 40 years in the future (min)', () => {
      const fakerCore = createFakerCore({
        randomizer: RANDOMIZER_MIN_VALUE,
      });

      const actual = fakeDateFuture(fakerCore, {
        years: { min: 20, max: 40 },
        refDate: new Date(Date.UTC(2020, 2, 1)),
      });

      expect(actual).toEqual(new Date(Date.UTC(2040, 2, 1, 0, 0, 1)));
    });

    it('should return a date between 20 and 40 years in the future (max)', () => {
      const fakerCore = createFakerCore({
        randomizer: RANDOMIZER_MAX_VALUE,
      });

      const actual = fakeDateFuture(fakerCore, {
        years: { min: 20, max: 40 },
        refDate: new Date(Date.UTC(2020, 2, 1)),
      });

      expect(actual).toEqual(new Date(Date.UTC(2060, 2, 1)));
    });

    it('should return a date at least min years in the future when the refDate is a leap day', () => {
      const fakerCore = createFakerCore({
        randomizer: RANDOMIZER_MIN_VALUE,
      });

      const actual = fakeDateFuture(fakerCore, {
        years: { min: 1, max: 2 },
        refDate: new Date(Date.UTC(2024, 1, 29, 12)),
      });

      // 2025-02-28 would be less than one year after 2024-02-29.
      expect(actual).toEqual(new Date(Date.UTC(2025, 2, 1, 12, 0, 1)));
    });

    it('should return a date at most max years in the future when the refDate is a leap day', () => {
      const fakerCore = createFakerCore({
        randomizer: RANDOMIZER_MAX_VALUE,
      });

      const actual = fakeDateFuture(fakerCore, {
        years: { min: 1, max: 2 },
        refDate: new Date(Date.UTC(2024, 1, 29, 12)),
      });

      // 2026-03-01 would be more than two years after 2024-02-29.
      expect(actual).toEqual(new Date(Date.UTC(2026, 1, 28, 12)));
    });
  },
});
