import { expect, it } from 'vitest';
import {
  Aircraft,
  fakeAirlineAircraftType,
} from '../../../src/modules/airline/aircraft-type';
import { testsFor } from '../../support/tests-for';

testsFor(fakeAirlineAircraftType, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random aircraft type from the Aircraft enum', () => {
      const actual = fakeAirlineAircraftType(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(Object.values(Aircraft)).toContain(actual);
    });
  },
});
