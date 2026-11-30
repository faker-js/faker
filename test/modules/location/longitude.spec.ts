import { describe, expect, it } from 'vitest';
import { allLocales } from '../../../src';
import { fakeLocationLongitude } from '../../../src/modules/location/longitude';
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

testsFor(fakeLocationLongitude, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with max option', { max: 10 })
      .capture('with min option', { min: -10 })
      .capture('with precision option', { precision: 10 })
      .capture('with max and min option', { max: 10, min: -10 })
      .capture('with max, min and precision option', {
        max: 10,
        min: -10,
        precision: 10,
      });
  },
});
