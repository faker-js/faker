import { expect, it, vi } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { FakerError } from '../../../src/errors/faker-error';
import { fakeDateBirthdate } from '../../../src/modules/date/birthdate';
import {
  RANDOMIZER_MAX_VALUE,
  RANDOMIZER_MIN_VALUE,
} from '../../support/randomizers';
import { testsFor } from '../../support/tests-for';
import { refDate } from './_date-test-utils';

function calculateAge(birthdate: Date, refDate: Date): number {
  let age = refDate.getFullYear() - birthdate.getFullYear();
  if (
    refDate.getMonth() < birthdate.getMonth() ||
    (refDate.getMonth() === birthdate.getMonth() &&
      refDate.getDate() < birthdate.getDate())
  ) {
    age--;
  }

  return age;
}

testsFor(fakeDateBirthdate, {
  snapshots: (registry) => {
    registry
      .capture('with only refDate', { refDate })
      .capture('with age and refDate', {
        mode: 'age',
        min: 40,
        max: 40,
        refDate,
      })
      .capture('with age range and refDate', {
        mode: 'age',
        min: 20,
        max: 80,
        refDate,
      })
      .capture('with year', {
        mode: 'year',
        min: 2000,
        max: 2000,
      })
      .capture('with year range', {
        mode: 'year',
        min: 1900,
        max: 2000,
      });
  },
  seeded: (fakerCore) => {
    it('returns a random birthdate', () => {
      const actual = fakeDateBirthdate(fakerCore);

      expect(actual).toBeInstanceOf(Date);
    });

    it('returns a random birthdate in one year', () => {
      const min = 1990;
      const max = 1990;

      const actual = fakeDateBirthdate(fakerCore, {
        min,
        max,
        mode: 'year',
      });

      // birthdate is a date object
      expect(actual).toBeInstanceOf(Date);

      // Generated date is between min and max
      expect(actual.getUTCFullYear()).toBeGreaterThanOrEqual(min);
      expect(actual.getUTCFullYear()).toBeLessThanOrEqual(max);
    });

    it('returns a random birthdate between two years', () => {
      const min = 1990;
      const max = 2000;

      const actual = fakeDateBirthdate(fakerCore, {
        min,
        max,
        mode: 'year',
      });

      // birthdate is a date object
      expect(actual).toBeInstanceOf(Date);

      // Generated date is between min and max
      expect(actual.getUTCFullYear()).toBeGreaterThanOrEqual(min);
      expect(actual.getUTCFullYear()).toBeLessThanOrEqual(max);
    });

    it('returns a random birthdate for specific age', () => {
      const min = 21;
      const max = 21;
      const refDate = new Date();

      const actual = fakeDateBirthdate(fakerCore, {
        min,
        max,
        refDate,
        mode: 'age',
      });

      expect(actual).toBeInstanceOf(Date);

      const value = actual.valueOf();
      const refDateValue = refDate.valueOf();

      expect(value).toBeLessThanOrEqual(refDateValue);

      const age = calculateAge(actual, refDate);

      expect(age).toBe(21);
    });

    it('returns a random birthdate between two ages', () => {
      const min = 21;
      const max = 22;
      const refDate = new Date();

      const actual = fakeDateBirthdate(fakerCore, { min, max, mode: 'age' });

      expect(actual).toBeInstanceOf(Date);

      const value = actual.valueOf();
      const refDateValue = refDate.valueOf();

      expect(value).toBeLessThanOrEqual(refDateValue);

      const age = calculateAge(actual, refDate);

      expect(age).toBeGreaterThanOrEqual(21);
      expect(age).toBeLessThanOrEqual(22);
    });

    it('should throw an error when the min > max year', () => {
      const min = 2000;
      const max = 1990;

      expect(() =>
        fakeDateBirthdate(fakerCore, { min, max, mode: 'year' })
      ).toThrow(
        new FakerError(
          `Max year 1990 should be greater than or equal to min year 2000.`
        )
      );
    });

    it('should throw an error when the min > max age', () => {
      const min = 31;
      const max = 25;
      const refDate = Date.UTC(2020, 0, 1);

      expect(() =>
        fakeDateBirthdate(fakerCore, { min, max, refDate, mode: 'age' })
      ).toThrow(
        new FakerError(
          `Max age 25 should be greater than or equal to min age 31.`
        )
      );
    });

    it.each(['invalid', Number.NaN, new Date(Number.NaN)] as const)(
      'should reject invalid refDates %s',
      (refDate) => {
        expect(() => fakeDateBirthdate(fakerCore, { refDate })).toThrow(
          new FakerError(`Invalid refDate date: ${refDate.toString()}`)
        );
      }
    );
  },
  manual: () => {
    it('does not read the default reference date in year mode', () => {
      const defaultRefDate = vi.fn<() => Date>(() => new Date(0));
      const fakerCore = createFakerCore({ config: { defaultRefDate } });

      fakeDateBirthdate(fakerCore, { mode: 'year', min: 2000, max: 2000 });

      expect(defaultRefDate).not.toHaveBeenCalled();
    });

    it('returns a birthdate of the min age when the refDate is a leap day', () => {
      const fakerCore = createFakerCore({
        randomizer: RANDOMIZER_MAX_VALUE,
      });
      const refDate = new Date(Date.UTC(2024, 1, 29, 12));

      const actual = fakeDateBirthdate(fakerCore, {
        min: 18,
        max: 18,
        refDate,
        mode: 'age',
      });

      // Born on 2006-02-28, the person turns 18 the day before the refDate.
      expect(actual).toEqual(new Date(Date.UTC(2006, 1, 28, 12)));
    });

    it('returns a birthdate of the max age when the refDate is a leap day', () => {
      const fakerCore = createFakerCore({
        randomizer: RANDOMIZER_MIN_VALUE,
      });
      const refDate = new Date(Date.UTC(2024, 1, 29, 12));

      const actual = fakeDateBirthdate(fakerCore, {
        min: 80,
        max: 80,
        refDate,
        mode: 'age',
      });

      // Born on 1943-03-01, the person is still 80 on the refDate.
      expect(actual).toEqual(new Date(Date.UTC(1943, 2, 1, 12)));
    });
  },
});
