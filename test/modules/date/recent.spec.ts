import { expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { FakerError } from '../../../src/errors/faker-error';
import { fakeDateRecent } from '../../../src/modules/date/recent';
import {
  RANDOMIZER_MAX_VALUE,
  RANDOMIZER_MIN_VALUE,
} from '../../support/randomizers';
import { testsFor } from '../../support/tests-for';
import { converterMap, refDate } from './_date-test-utils';

testsFor(fakeDateRecent, {
  snapshots: (registry) => {
    registry
      .capture('with only string refDate', { refDate })
      .capture('with only Date refDate', { refDate: new Date(refDate) })
      .capture('with only number refDate', {
        refDate: new Date(refDate).getTime(),
      })
      .capture('with value numeric', { days: 10, refDate })
      .capture('with value range', { days: { min: 3, max: 12 }, refDate });
  },
  seeded: (fakerCore) => {
    it('should return a date N days from the recent past', () => {
      const actual = fakeDateRecent(fakerCore, { days: 30 });

      expect(actual).lessThanOrEqual(new Date());
    });

    it('should return a date between 20 and 40 days in the past', () => {
      const today = new Date();
      const daysAgoMax = 40;
      const dayAgoMax = new Date(today);
      dayAgoMax.setDate(dayAgoMax.getDate() - daysAgoMax);

      const daysAgoMin = 20;
      const dayAgoMin = new Date(today);
      dayAgoMin.setDate(dayAgoMin.getDate() - daysAgoMin);

      const actual = fakeDateRecent(fakerCore, {
        days: { min: daysAgoMin, max: daysAgoMax },
      });

      expect(actual).lessThan(today);
      expect(actual).lessThan(dayAgoMin);
      expect(actual).greaterThanOrEqual(dayAgoMax);
    });

    it('should throw an error when days = 0', () => {
      const refDate = new Date();
      expect(() =>
        fakeDateRecent(fakerCore, { days: 0, refDate: refDate.toISOString() })
      ).toThrow(new FakerError('Days must be greater than 0.'));
    });

    it.each([
      0.5,
      { min: 0, max: 1.5 },
      { min: 0.5, max: 2 },
      Number.POSITIVE_INFINITY,
      { min: 1, max: Number.POSITIVE_INFINITY },
      2 ** 53,
    ])('should throw an error when days is not a safe integer (%o)', (days) => {
      expect(() => fakeDateRecent(fakerCore, { days })).toThrow(
        new FakerError('Days must be safe integers.')
      );
    });

    it('should throw an error when days.min > days.max', () => {
      const refDate = new Date();
      expect(() =>
        fakeDateRecent(fakerCore, {
          days: { min: 3, max: 2 },
          refDate: refDate.toISOString(),
        })
      ).toThrow(
        new FakerError(
          'The maximum amount of days must be greater than the minimum amount of days.'
        )
      );
    });

    it('should throw an error when days.min = days.max', () => {
      const refDate = new Date();
      expect(() =>
        fakeDateRecent(fakerCore, {
          days: { min: 6, max: 6 },
          refDate: refDate.toISOString(),
        })
      ).toThrow(
        new FakerError(
          'The maximum amount of days must be greater than the minimum amount of days.'
        )
      );
    });

    it.each(converterMap)(
      'should return a date N days from the recent past, starting from refDate',
      (converter) => {
        const days = 30;
        const refDate = new Date(2120, 11, 9, 10, 0, 0, 0); // set the date beyond the usual calculation (to make sure this is working correctly)

        const lowerBound = new Date(
          refDate.getTime() - days * 24 * 60 * 60 * 1000
        );

        const actual = fakeDateRecent(fakerCore, {
          days,
          refDate: converter(refDate),
        });

        expect(
          lowerBound,
          '`recent()` date should not be further back than `n` days ago'
        ).lessThanOrEqual(actual);
        expect(
          actual,
          '`recent()` date should not be ahead of the starting date reference'
        ).lessThanOrEqual(refDate);
      }
    );

    it.each(['invalid', Number.NaN, new Date(Number.NaN)] as const)(
      'should reject invalid refDates %s',
      (refDate) => {
        expect(() => fakeDateRecent(fakerCore, { refDate })).toThrow(
          new FakerError(`Invalid refDate date: ${refDate.toString()}`)
        );
      }
    );
  },
  manual: () => {
    it('should return a date between 20 and 40 days in the past (min)', () => {
      const fakerCore = createFakerCore({
        randomizer: RANDOMIZER_MAX_VALUE,
      });

      const actual = fakeDateRecent(fakerCore, {
        days: { min: 20, max: 40 },
        refDate: new Date(Date.UTC(2020, 2, 1, 0, 0, 1)),
      });

      expect(actual).toEqual(new Date(Date.UTC(2020, 1, 10)));
    });

    it('should return a date between 20 and 40 days in the past (max)', () => {
      const fakerCore = createFakerCore({
        randomizer: RANDOMIZER_MIN_VALUE,
      });

      const actual = fakeDateRecent(fakerCore, {
        days: { min: 20, max: 40 },
        refDate: new Date(Date.UTC(2020, 2, 1)),
      });

      expect(actual).toEqual(new Date(Date.UTC(2020, 0, 21)));
    });
  },
});
