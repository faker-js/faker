import { expect, it } from 'vitest';
import { Aircraft } from '../../../src';
import { fakeAirlineSeat } from '../../../src/modules/airline/seat';
import { testsFor } from '../../support/tests-for';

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
    const seatRegex = /^(\d{1,2})([A-K])$/;

    it('should return a random narrowbody seat when not passing an argument', () => {
      const seat = fakeAirlineSeat(fakerCore);
      const matchResult = seatRegex.exec(seat);
      expectNotNull(matchResult);
      const row = matchResult[1];
      const seatLetter = matchResult[2];
      expect(row).toSatisfy((row: number) => row >= 1 && row <= 35);
      expect(seatLetter).toMatch(/^[A-F]$/);
    });

    it('should return a random narrowbody seat', () => {
      const seat = fakeAirlineSeat(fakerCore, {
        aircraftType: Aircraft.Narrowbody,
      });
      const matchResult = seatRegex.exec(seat);
      expectNotNull(matchResult);
      const row = matchResult[1];
      const seatLetter = matchResult[2];
      expect(row).toSatisfy((row: number) => row >= 1 && row <= 35);
      expect(seatLetter).toMatch(/^[A-F]$/);
    });

    it('should return a random regional seat', () => {
      const seat = fakeAirlineSeat(fakerCore, {
        aircraftType: Aircraft.Regional,
      });
      const matchResult = seatRegex.exec(seat);
      expectNotNull(matchResult);
      const row = matchResult[1];
      const seatLetter = matchResult[2];
      expect(row).toSatisfy((row: number) => row >= 1 && row <= 20);
      expect(seatLetter).toMatch(/^[A-D]$/);
    });

    it('should return a random widebody seat', () => {
      const seat = fakeAirlineSeat(fakerCore, {
        aircraftType: Aircraft.Widebody,
      });
      const matchResult = seatRegex.exec(seat);
      expectNotNull(matchResult);
      const row = matchResult[1];
      const seatLetter = matchResult[2];
      expect(row).toSatisfy((row: number) => row >= 1 && row <= 60);
      expect(seatLetter).toMatch(/^[A-HJ-K]$/);
    });
  },
});
