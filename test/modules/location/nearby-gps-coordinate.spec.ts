import { describe, expect, it } from 'vitest';
import { allLocales } from '../../../src';
import { fakeLocationNearbyGPSCoordinate } from '../../../src/modules/location/nearby-gps-coordinate';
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

testsFor(fakeLocationNearbyGPSCoordinate, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('near origin', { origin: [0, 0] })
      .capture('with origin and radius', { origin: [37, -13], radius: 15 })
      .capture('with origin, radius and isMetric', {
        origin: [37, -13],
        radius: 15,
        isMetric: true,
      })
      .capture('with origin and isMetric', {
        origin: [37, -13],
        isMetric: true,
      })
      .capture('with radius and isMetric', { radius: 15, isMetric: true })
      .capture('only radius', { radius: 12 })
      .capture('only isMetric', { isMetric: true });
  },
});
