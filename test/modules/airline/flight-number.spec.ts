import { expect, it } from 'vitest';
import { fakeAirlineFlightNumber } from '../../../src/modules/airline/flight-number';
import { testsFor } from '../../support/tests-for';

testsFor(fakeAirlineFlightNumber, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('flightNumber length 3', { length: 3 })
      .capture('flightNumber length 2 to 4', { length: { min: 2, max: 4 } })
      .capture('flightNumber addLeadingZeros', { addLeadingZeros: true })
      .capture('flightNumber length 3 and addLeadingZeros', {
        length: 3,
        addLeadingZeros: true,
      })
      .capture('flightNumber length 2 to 4 and addLeadingZeros', {
        length: { min: 2, max: 4 },
        addLeadingZeros: true,
      });
  },
  seeded: (fakerCore) => {
    it('should return a random flight number', () => {
      const flightNumber = fakeAirlineFlightNumber(fakerCore);
      expect(flightNumber).toMatch(/^[1-9][0-9]{0,3}$/);
    });

    it('should return a random flight number with 3 digits', () => {
      const flightNumber = fakeAirlineFlightNumber(fakerCore, { length: 3 });
      expect(flightNumber).toMatch(/^[1-9][0-9]{2}$/);
    });

    it('should return a random flight number with 2 to 4 digits', () => {
      const flightNumber = fakeAirlineFlightNumber(fakerCore, {
        length: { min: 2, max: 4 },
      });
      expect(flightNumber).toMatch(/^[1-9][0-9]{1,3}$/);
    });

    it('should return a random flight number with leading zeros', () => {
      const flightNumber = fakeAirlineFlightNumber(fakerCore, {
        addLeadingZeros: true,
      });
      expect(flightNumber).toMatch(/^[0-9]{4}$/);
    });

    it('should return a random flight number with 3 digits and leading zeros', () => {
      const flightNumber = fakeAirlineFlightNumber(fakerCore, {
        length: 3,
        addLeadingZeros: true,
      });
      expect(flightNumber).toMatch(/^[0-9][1-9][0-9]{2}$/);
    });

    it('should return a random flight number with 2 to 4 digits and leading zeros', () => {
      const flightNumber = fakeAirlineFlightNumber(fakerCore, {
        length: { min: 2, max: 4 },
        addLeadingZeros: true,
      });
      expect(flightNumber).toMatch(/^[0-9]{1,4}$/);
    });
  },
});
