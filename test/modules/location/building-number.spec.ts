import { describe, expect, it } from 'vitest';
import { allLocales } from '../../../src';
import { fakeLocationBuildingNumber } from '../../../src/modules/location/building-number';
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

testsFor(fakeLocationBuildingNumber, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('never starts with a zero', () => {
      const buildingNumber = fakeLocationBuildingNumber(fakerCore);
      expect(buildingNumber).not.toStartWith('0');
    });
  },
});
