import { expect, it } from 'vitest';
import { FakerError, SimpleFaker } from '../../../src';
import { fakeDateBirthdate } from '../../../src/modules/date/birthdate';
import {
  RANDOMIZER_MAX_VALUE,
  RANDOMIZER_MIN_VALUE,
} from '../../support/randomizers';
import { testsFor } from '../../support/tests-for';

const refDate = '2021-02-21T17:09:15.711Z';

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
      const birthdate = fakeDateBirthdate(fakerCore);
      expect(birthdate).toBeInstanceOf(Date);
    });

    it('returns a random birthdate in one year', () => {
      const min = 1990;
      const max = 1990;

      const birthdate = fakeDateBirthdate(fakerCore, {
        min,
        max,
        mode: 'year',
      });

      // birthdate is a date object
      expect(birthdate).toBeInstanceOf(Date);

      // Generated date is between min and max
      expect(birthdate.getUTCFullYear()).toBeGreaterThanOrEqual(min);
      expect(birthdate.getUTCFullYear()).toBeLessThanOrEqual(max);
    });

    it('returns a random birthdate between two years', () => {
      const min = 1990;
      const max = 2000;

      const birthdate = fakeDateBirthdate(fakerCore, {
        min,
        max,
        mode: 'year',
      });

      // birthdate is a date object
      expect(birthdate).toBeInstanceOf(Date);

      // Generated date is between min and max
      expect(birthdate.getUTCFullYear()).toBeGreaterThanOrEqual(min);
      expect(birthdate.getUTCFullYear()).toBeLessThanOrEqual(max);
    });

    it('returns a random birthdate for specific age', () => {
      const min = 21;
      const max = 21;
      const refDate = new Date();

      const birthdate = fakeDateBirthdate(fakerCore, {
        min,
        max,
        refDate,
        mode: 'age',
      });

      expect(birthdate).toBeInstanceOf(Date);
      const value = birthdate.valueOf();
      const refDateValue = refDate.valueOf();
      expect(value).toBeLessThanOrEqual(refDateValue);
      const age = calculateAge(birthdate, refDate);
      expect(age).toBe(21);
    });

    it('returns a random birthdate between two ages', () => {
      const min = 21;
      const max = 22;
      const refDate = new Date();

      const birthdate = fakeDateBirthdate(fakerCore, { min, max, mode: 'age' });

      expect(birthdate).toBeInstanceOf(Date);
      const value = birthdate.valueOf();
      const refDateValue = refDate.valueOf();
      expect(value).toBeLessThanOrEqual(refDateValue);
      const age = calculateAge(birthdate, refDate);
      expect(age).toBeGreaterThanOrEqual(21);
      expect(age).toBeLessThanOrEqual(22);
    });

    it('returns a birthdate of the min age when the refDate is a leap day', () => {
      const customFaker = new SimpleFaker({
        randomizer: RANDOMIZER_MAX_VALUE,
      });
      const refDate = new Date(Date.UTC(2024, 1, 29, 12));

      const birthdate = customFaker.date.birthdate({
        min: 18,
        max: 18,
        refDate,
        mode: 'age',
      });

      // Born on 2006-02-28, the person turns 18 the day before the refDate.
      expect(birthdate).toEqual(new Date(Date.UTC(2006, 1, 28, 12)));
    });

    it('returns a birthdate of the max age when the refDate is a leap day', () => {
      const customFaker = new SimpleFaker({
        randomizer: RANDOMIZER_MIN_VALUE,
      });
      const refDate = new Date(Date.UTC(2024, 1, 29, 12));

      const birthdate = customFaker.date.birthdate({
        min: 80,
        max: 80,
        refDate,
        mode: 'age',
      });

      // Born on 1943-03-01, the person is still 80 on the refDate.
      expect(birthdate).toEqual(new Date(Date.UTC(1943, 2, 1, 12)));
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
  },
});
