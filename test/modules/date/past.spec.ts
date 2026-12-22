import { expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { FakerError } from '../../../src/errors/faker-error';
import { fakeDatePast } from '../../../src/modules/date/past';
import {
  RANDOMIZER_MAX_VALUE,
  RANDOMIZER_MIN_VALUE,
} from '../../support/randomizers';
import { testsFor } from '../../support/tests-for';
import { converterMap, refDate } from './_date-test-utils';

testsFor(fakeDatePast, {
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
    it('should return a date 5 years in the past', () => {
      const today = new Date();
      const yearsAgo = new Date(today);
      yearsAgo.setFullYear(yearsAgo.getFullYear() - 5);

      const actual = fakeDatePast(fakerCore, { years: 5 });

      expect(actual).lessThan(today);
      expect(actual).greaterThanOrEqual(yearsAgo);
    });

    it('should return a date between 20 and 40 years in the past', () => {
      const today = new Date();
      const yearsAgoMax = 40;
      const yearAgoMax = new Date(today);
      yearAgoMax.setFullYear(yearAgoMax.getFullYear() - yearsAgoMax);

      const yearsAgoMin = 20;
      const yearAgoMin = new Date(today);
      yearAgoMin.setFullYear(yearAgoMin.getFullYear() - yearsAgoMin);

      const actual = fakeDatePast(fakerCore, {
        years: { min: yearsAgoMin, max: yearsAgoMax },
      });

      expect(actual).lessThan(today);
      expect(actual).lessThan(yearAgoMin);
      expect(actual).greaterThanOrEqual(yearAgoMax);
    });

    it('should throw an error when years = 0', () => {
      const refDate = new Date();
      expect(() =>
        fakeDatePast(fakerCore, { years: 0, refDate: refDate.toISOString() })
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
        expect(() => fakeDatePast(fakerCore, { years })).toThrow(
          new FakerError('Years must be safe integers.')
        );
      }
    );

    it('should throw an error when years.min > years.max', () => {
      const refDate = new Date();
      expect(() =>
        fakeDatePast(fakerCore, {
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
        fakeDatePast(fakerCore, {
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
      'should return a past date relative to given refDate',
      (converter) => {
        const refDate = new Date();
        refDate.setFullYear(refDate.getFullYear() + 5);

        const actual = fakeDatePast(fakerCore, {
          years: 5,
          refDate: converter(refDate),
        });

        expect(actual).lessThan(refDate);
        expect(actual).greaterThan(new Date());
      }
    );

    it.each(['invalid', Number.NaN, new Date(Number.NaN)] as const)(
      'should reject invalid refDates %s',
      (refDate) => {
        expect(() => fakeDatePast(fakerCore, { refDate })).toThrow(
          new FakerError(`Invalid refDate date: ${refDate.toString()}`)
        );
      }
    );
  },
  manual: () => {
    it('should return a date between 20 and 40 years in the past (min)', () => {
      const fakerCore = createFakerCore({
        randomizer: RANDOMIZER_MAX_VALUE,
      });

      const actual = fakeDatePast(fakerCore, {
        years: { min: 20, max: 40 },
        refDate: new Date(Date.UTC(2020, 2, 1, 0, 0, 1)),
      });

      expect(actual).toEqual(new Date(Date.UTC(2000, 2, 1)));
    });

    it('should return a date between 20 and 40 years in the past (max)', () => {
      const fakerCore = createFakerCore({
        randomizer: RANDOMIZER_MIN_VALUE,
      });

      const actual = fakeDatePast(fakerCore, {
        years: { min: 20, max: 40 },
        refDate: new Date(Date.UTC(2020, 2, 1)),
      });

      expect(actual).toEqual(new Date(Date.UTC(1980, 2, 1)));
    });

    it('should return a date at least min years in the past when the refDate is a leap day', () => {
      const fakerCore = createFakerCore({
        randomizer: RANDOMIZER_MAX_VALUE,
      });

      const actual = fakeDatePast(fakerCore, {
        years: { min: 1, max: 2 },
        refDate: new Date(Date.UTC(2024, 1, 29, 12)),
      });

      // 2023-03-01 would be less than one year before 2024-02-29.
      expect(actual).toEqual(new Date(Date.UTC(2023, 1, 28, 11, 59, 59)));
    });

    it('should return a date at most max years in the past when the refDate is a leap day', () => {
      const fakerCore = createFakerCore({
        randomizer: RANDOMIZER_MIN_VALUE,
      });

      const actual = fakeDatePast(fakerCore, {
        years: { min: 1, max: 2 },
        refDate: new Date(Date.UTC(2024, 1, 29, 12)),
      });

      // 2022-02-28 would be more than two years before 2024-02-29.
      expect(actual).toEqual(new Date(Date.UTC(2022, 2, 1, 12)));
    });
  },
});
