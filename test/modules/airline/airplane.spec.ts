import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeAirlineAirplane } from '../../../src/modules/airline/airplane';
import { testsFor } from '../../support/tests-for';

testsFor(fakeAirlineAirplane, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random value from airplane array', () => {
      const airplane = fakeAirlineAirplane(fakerCore);
      expect(fakerCore.locale.airline.airplane).toContainEqual(airplane);
    });
  },
});
