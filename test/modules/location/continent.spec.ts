import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeLocationContinent } from '../../../src/modules/location/continent';
import { testsFor } from '../../support/tests-for';

testsFor(fakeLocationContinent, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('returns random continent', () => {
      const actual = fakeLocationContinent(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.location.continent).toContain(actual);
    });
  },
});
