import { expect, it } from 'vitest';
import { Aircraft } from '../../../src/modules/airline/aircraft-type';
import { fakeAirlineSeat } from '../../../src/modules/airline/seat';
import { testsFor } from '../../support/tests-for';

const seatRegex = /^(\d{1,2})([A-K])$/;

function parseSeat(seat: string): [row: number, seatLetter: string] {
  const matchResult = seatRegex.exec(seat);
  expectNotNull(matchResult);
  return [Number.parseInt(matchResult[1]), matchResult[2]] as const;
}

function expectNotNull<T>(value: T): asserts value is NonNullable<T> {
  expect(value).not.toBeNull();
}

testsFor(fakeAirlineSeat, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('aircraftType narrowbody', { aircraftType: 'narrowbody' })
      .capture('aircraftType regional', { aircraftType: 'regional' })
      .capture('aircraftType widebody', { aircraftType: 'widebody' });
  },
  seeded: (fakerCore) => {
    it('should return a random narrowbody seat when not passing an argument', () => {
      const actual = fakeAirlineSeat(fakerCore);
      const [row, seatLetter] = parseSeat(actual);

      expect(actual).toBeTypeOf('string');
      expect(row).toSatisfy((row) => row >= 1 && row <= 35);
      expect(seatLetter).toMatch(/^[A-F]$/);
    });

    it('should return a random narrowbody seat', () => {
      const actual = fakeAirlineSeat(fakerCore, {
        aircraftType: Aircraft.Narrowbody,
      });
      const [row, seatLetter] = parseSeat(actual);

      expect(row).toSatisfy((row) => row >= 1 && row <= 35);
      expect(seatLetter).toMatch(/^[A-F]$/);
    });

    it('should return a random regional seat', () => {
      const actual = fakeAirlineSeat(fakerCore, {
        aircraftType: Aircraft.Regional,
      });
      const [row, seatLetter] = parseSeat(actual);

      expect(row).toSatisfy((row) => row >= 1 && row <= 20);
      expect(seatLetter).toMatch(/^[A-D]$/);
    });

    it('should return a random widebody seat', () => {
      const actual = fakeAirlineSeat(fakerCore, {
        aircraftType: Aircraft.Widebody,
      });
      const [row, seatLetter] = parseSeat(actual);

      expect(row).toSatisfy((row) => row >= 1 && row <= 60);
      expect(seatLetter).toMatch(/^[A-HJ-K]$/);
    });
  },
});
