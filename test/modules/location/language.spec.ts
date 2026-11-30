import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeLocationLanguage } from '../../../src/modules/location/language';
import { testsFor } from '../../support/tests-for';

testsFor(fakeLocationLanguage, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random language', () => {
      const actual = fakeLocationLanguage(fakerCore);

      expect(actual.name).toBeTruthy();
      expect(actual.alpha2).toBeTruthy();
      expect(actual.alpha2).toHaveLength(2);
      expect(actual.alpha3).toBeTruthy();
      expect(actual.alpha3).toHaveLength(3);

      expect(fakerCore.locale.location.language).toContain(actual);
    });
  },
});
