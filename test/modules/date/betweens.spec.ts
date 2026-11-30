import { expect, it } from 'vitest';
import { FakerError } from '../../../src';
import { fakeDateBetweens } from '../../../src/modules/date/betweens';
import { testsFor } from '../../support/tests-for';

const converterMap = [
  (d: Date) => d,
  (d: Date) => d.toISOString(),
  (d: Date) => d.valueOf(),
];

testsFor(fakeDateBetweens, {
  snapshots: (registry) => {
    registry
      .capture('with string dates', {
        from: '2021-02-21T17:09:15.711Z',
        to: '2021-04-21T17:11:17.711Z',
      })
      .capture('with Date dates', {
        from: new Date('2021-02-21T17:09:15.711Z'),
        to: new Date('2021-04-21T17:11:17.711Z'),
      })
      .capture('with mixed dates', {
        from: '2021-02-21T17:09:15.711Z',
        to: new Date('2021-04-21T17:11:17.711Z'),
      })
      .capture('with string dates and count', {
        from: '2021-02-21T17:09:15.711Z',
        to: '2021-04-21T17:11:17.711Z',
        count: 5,
      })
      .capture('with Date dates and count', {
        from: new Date('2021-02-21T17:09:15.711Z'),
        to: new Date('2021-04-21T17:11:17.711Z'),
        count: 5,
      })
      .capture('with Date dates and count range', {
        from: new Date('2021-02-21T17:09:15.711Z'),
        to: new Date('2021-04-21T17:11:17.711Z'),
        count: { min: 3, max: 5 },
      });
  },
  seeded: (fakerCore) => {
    it.each(converterMap)(
      'should return an array of 3 ( by default ) sorted random dates between the dates given',
      (converter) => {
        const from = new Date(1990, 5, 7, 9, 11, 0, 0);
        const to = new Date(2000, 6, 8, 10, 12, 0, 0);

        const dates = fakeDateBetweens(fakerCore, {
          from: converter(from),
          to: converter(to),
        });

        expect(dates).toHaveLength(3);

        expect(dates[0]).greaterThan(from);
        expect(dates[0]).lessThan(dates[1]);
        expect(dates[1]).lessThan(dates[2]);
        expect(dates[2]).lessThan(to);
      }
    );

    it.each(converterMap)(
      'should return an array of 2 sorted random dates between the dates given',
      (converter) => {
        const from = new Date(1990, 5, 7, 9, 11, 0, 0);
        const to = new Date(2000, 6, 8, 10, 12, 0, 0);

        const dates = fakeDateBetweens(fakerCore, {
          from: converter(from),
          to: converter(to),
          count: 2,
        });

        expect(dates).toHaveLength(2);

        expect(dates[0]).greaterThan(from);
        expect(dates[0]).lessThan(dates[1]);
        expect(dates[1]).lessThan(to);
      }
    );

    it.each(converterMap)(
      'should return an array of 3-5 sorted random dates between the dates given',
      (converter) => {
        const from = new Date(1990, 5, 7, 9, 11, 0, 0);
        const to = new Date(2000, 6, 8, 10, 12, 0, 0);

        const dates = fakeDateBetweens(fakerCore, {
          from: converter(from),
          to: converter(to),
          count: {
            min: 3,
            max: 5,
          },
        });

        expect(dates.length).greaterThanOrEqual(3);
        expect(dates.length).lessThanOrEqual(5);

        expect(dates[0]).greaterThan(from);
        for (let i = 1; i < dates.length; i++) {
          expect(dates[i]).greaterThan(dates[i - 1]);
        }

        expect(dates.at(-1)).lessThan(to);
      }
    );

    it('should throw an error when from is after to', () => {
      expect(() =>
        fakeDateBetweens(fakerCore, {
          from: '2000-01-01',
          to: '1990-01-01',
          count: 3,
        })
      ).toThrow(new FakerError('`from` date must be before `to` date.'));
    });

    it('should throw an error if to is invalid', () => {
      expect(() =>
        fakeDateBetweens(fakerCore, {
          from: '1990-01-01',
          to: 'not-a-date',
          count: 3,
        })
      ).toThrow(new FakerError('Invalid to date: not-a-date'));
    });
  },
});
