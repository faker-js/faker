import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeAirlineAirport } from '../../../src/modules/airline/airport';
import { testsFor } from '../../support/tests-for';

testsFor(fakeAirlineAirport, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random value from airport array', () => {
      const actual = fakeAirlineAirport(fakerCore);

      expect(actual).toBeTypeOf('object');
      expect(fakerCore.locale.airline.airport).toContainEqual(actual);
    });
  },
});
