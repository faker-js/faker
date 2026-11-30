import { describe, expect, it } from 'vitest';
import { allLocales } from '../../../src';
import en from '../../../src/locales/en';
import { fakeLocationLanguage } from '../../../src/modules/location/language';
import { testsFor } from '../../support/tests-for';

// https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html

describe('definitions', () => {
  describe('timeZone', () => {
    it.each(Object.entries(allLocales))(
      'locale data for %s should be a subset of the base locale',
      (locale, data) => {
        if (locale === 'base') {
          expect(data.location?.time_zone).toSatisfy(Array.isArray);
          expect(data.location?.time_zone?.length).toBeGreaterThan(0);
          expect(data.location?.time_zone).toEqual(
            allLocales.base.date?.time_zone
          );
        } else if (data.location?.time_zone != null) {
          expect(data.location.time_zone).toSatisfy(Array.isArray);
          expect(data.location.time_zone.length).toBeGreaterThan(0);
          // expected and actual are flipped here
          expect(allLocales.base.date?.time_zone).toEqual(
            expect.arrayContaining(data.location.time_zone)
          );
        }
      }
    );
  });
});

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
