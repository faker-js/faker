import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeAirlineAirline } from '../../../src/modules/airline/airline';
import { testsFor } from '../../support/tests-for';

testsFor(fakeAirlineAirline, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random value from airline array', () => {
      const airline = fakeAirlineAirline(fakerCore);
      expect(fakerCore.locale.airline.airline).toContainEqual(airline);
    });
  },
});
