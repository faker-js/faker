import { expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { FakerError } from '../../../src/errors/faker-error';
import { fakeDateSoon } from '../../../src/modules/date/soon';
import {
  RANDOMIZER_MAX_VALUE,
  RANDOMIZER_MIN_VALUE,
} from '../../support/randomizers';
import { testsFor } from '../../support/tests-for';
import { converterMap, refDate } from './_date-test-utils';

testsFor(fakeDateSoon, {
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
    it('should return a date N days into the future', () => {
      const actual = fakeDateSoon(fakerCore, { days: 30 });

      expect(actual).greaterThanOrEqual(new Date());
    });

    it('should return a date between 20 and 40 days in the future', () => {
      const today = new Date();
      const daysUntilMin = 20;
      const dayUntilMin = new Date(today);
      dayUntilMin.setDate(dayUntilMin.getDate() + daysUntilMin);

      const daysUntilMax = 40;
      const dayUntilMax = new Date(today);
      dayUntilMax.setDate(dayUntilMax.getDate() + daysUntilMax);

      const actual = fakeDateSoon(fakerCore, {
        days: { min: daysUntilMin, max: daysUntilMax },
      });

      expect(actual).greaterThan(today);
      expect(actual).greaterThan(dayUntilMin);
      expect(actual).lessThanOrEqual(dayUntilMax);
    });

    it('should throw an error when days = 0', () => {
      const refDate = new Date();
      expect(() =>
        fakeDateSoon(fakerCore, { days: 0, refDate: refDate.toISOString() })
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
      expect(() => fakeDateSoon(fakerCore, { days })).toThrow(
        new FakerError('Days must be safe integers.')
      );
    });

    it('should throw an error when days.min > days.max', () => {
      const refDate = new Date();
      expect(() =>
        fakeDateSoon(fakerCore, {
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
        fakeDateSoon(fakerCore, {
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
      'should return a date N days from the recent future, starting from refDate',
      (converter) => {
        const days = 30;
        const refDate = new Date(1880, 11, 9, 10, 0, 0, 0); // set the date beyond the usual calculation (to make sure this is working correctly)

        const upperBound = new Date(
          refDate.getTime() + days * 24 * 60 * 60 * 1000
        );

        const actual = fakeDateSoon(fakerCore, {
          days,
          refDate: converter(refDate),
        });

        expect(
          actual,
          '`soon()` date should not be further ahead than `n` days from now'
        ).lessThanOrEqual(upperBound);
        expect(
          refDate,
          '`soon()` date should not be behind the starting date reference'
        ).lessThanOrEqual(actual);
      }
    );

    it.each(['invalid', Number.NaN, new Date(Number.NaN)] as const)(
      'should reject invalid refDates %s',
      (refDate) => {
        expect(() => fakeDateSoon(fakerCore, { refDate })).toThrow(
          new FakerError(`Invalid refDate date: ${refDate.toString()}`)
        );
      }
    );
  },
  manual: () => {
    it('should return a date between 20 and 40 days in the future (min)', () => {
      const fakerCore = createFakerCore({
        randomizer: RANDOMIZER_MIN_VALUE,
      });

      const actual = fakeDateSoon(fakerCore, {
        days: { min: 20, max: 40 },
        refDate: new Date(Date.UTC(2020, 2, 1)),
      });

      expect(actual).toEqual(new Date(Date.UTC(2020, 2, 21, 0, 0, 1)));
    });

    it('should return a date between 20 and 40 days in the future (max)', () => {
      const fakerCore = createFakerCore({
        randomizer: RANDOMIZER_MAX_VALUE,
      });

      const actual = fakeDateSoon(fakerCore, {
        days: { min: 20, max: 40 },
        refDate: new Date(Date.UTC(2020, 2, 1)),
      });

      expect(actual).toEqual(new Date(Date.UTC(2020, 3, 10)));
    });
  },
});
