import { expect, it } from 'vitest';
import { FakerError } from '../../../src';
import { fakeDateBetween } from '../../../src/modules/date/between';
import { testsFor } from '../../support/tests-for';

const converterMap = [
  (d: Date) => d,
  (d: Date) => d.toISOString(),
  (d: Date) => d.valueOf(),
];

testsFor(fakeDateBetween, {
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
      });
  },
  seeded: (fakerCore) => {
    it.each(converterMap)(
      'should return a random date between the dates given',
      (converter) => {
        const from = new Date(1990, 5, 7, 9, 11, 0, 0);
        const to = new Date(2000, 6, 8, 10, 12, 0, 0);

        const date = fakeDateBetween(fakerCore, {
          from: converter(from),
          to: converter(to),
        });

        expect(date).greaterThan(from);
        expect(date).lessThan(to);
      }
    );

    it('should throw an error when from is after to', () => {
      expect(() =>
        fakeDateBetween(fakerCore, {
          from: '2000-01-01',
          to: '1990-01-01',
        })
      ).toThrow(new FakerError('`from` date must be before `to` date.'));
    });

    it('should allow date 0 (start of UNIX epoch)', () => {
      const date = fakeDateBetween(fakerCore, {
        from: 0,
        to: '1970-12-31',
      });
      expect(date).greaterThan(new Date(0));
    });

    it('should throw an error if to is invalid', () => {
      expect(() =>
        fakeDateBetween(fakerCore, {
          from: '1990-01-01',
          to: 'not-a-date',
        })
      ).toThrow(new FakerError('Invalid to date: not-a-date'));
    });
  },
});
