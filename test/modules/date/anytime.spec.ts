import { expect, it } from 'vitest';
import { FakerError } from '../../../src/errors/faker-error';
import { fakeDateAnytime } from '../../../src/modules/date/anytime';
import { testsFor } from '../../support/tests-for';
import { refDate } from './_date-test-utils';

testsFor(fakeDateAnytime, {
  snapshots: (registry) => {
    registry
      .capture('with only string refDate', { refDate })
      .capture('with only Date refDate', { refDate: new Date(refDate) })
      .capture('with only number refDate', {
        refDate: new Date(refDate).getTime(),
      });
  },
  seeded: (fakerCore) => {
    it('should return a date', () => {
      const actual = fakeDateAnytime(fakerCore);

      expect(actual).toBeDefined();
      expect(actual).toBeInstanceOf(Date);
    });

    it.each(['invalid', Number.NaN, new Date(Number.NaN)] as const)(
      'should reject invalid refDates %s',
      (refDate) => {
        expect(() => fakeDateAnytime(fakerCore, { refDate })).toThrow(
          new FakerError(`Invalid refDate date: ${refDate.toString()}`)
        );
      }
    );
  },
});
