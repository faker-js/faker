import { expect, it } from 'vitest';
import { fakeLocationLatitude } from '../../../src/modules/location/latitude';
import { fakeLocationLongitude } from '../../../src/modules/location/longitude';
import { fakeLocationNearbyGPSCoordinate } from '../../../src/modules/location/nearby-gps-coordinate';
import { testsFor } from '../../support/tests-for';
import { times } from '../../support/times';

function degreesToRadians(degrees: number) {
  return degrees * (Math.PI / 180.0);
}

function kilometersToMiles(miles: number) {
  return miles * 0.621371;
}

// https://nssdc.gsfc.nasa.gov/planetary/factsheet/earthfact.html
const EQUATORIAL_EARTH_RADIUS = 6378.137;

function haversine(
  latitude1: number,
  longitude1: number,
  latitude2: number,
  longitude2: number,
  isMetric: boolean
) {
  const distanceLatitude = degreesToRadians(latitude2 - latitude1);
  const distanceLongitude = degreesToRadians(longitude2 - longitude1);
  const a =
    Math.sin(distanceLatitude / 2) * Math.sin(distanceLatitude / 2) +
    Math.cos(degreesToRadians(latitude1)) *
      Math.cos(degreesToRadians(latitude2)) *
      Math.sin(distanceLongitude / 2) *
      Math.sin(distanceLongitude / 2);
  const distance =
    EQUATORIAL_EARTH_RADIUS * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return isMetric ? distance : kilometersToMiles(distance);
}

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
  seeded: (fakerCore) => {
    it.each(
      times(100).flatMap((radius) => [
        [{ isMetric: true, radius }],
        [{ isMetric: false, radius }],
      ])
    )(
      'should return random gps coordinate within a distance of another one (%j)',
      ({ isMetric, radius }) => {
        const originLatitude = fakeLocationLatitude(fakerCore);
        const originLongitude = fakeLocationLongitude(fakerCore);

        const actual = fakeLocationNearbyGPSCoordinate(fakerCore, {
          origin: [originLatitude, originLongitude],
          radius,
          isMetric,
        });

        expect(actual).toHaveLength(2);
        expect(actual[0]).toBeTypeOf('number');
        expect(actual[1]).toBeTypeOf('number');

        const [latitude, longitude] = actual;

        expect(latitude).toBeGreaterThanOrEqual(-90.0);
        expect(latitude).toBeLessThanOrEqual(90.0);

        expect(longitude).toBeGreaterThanOrEqual(-180.0);
        expect(longitude).toBeLessThanOrEqual(180.0);

        const actualDistance = haversine(
          originLatitude,
          originLongitude,
          latitude,
          longitude,
          isMetric
        );

        expect(actualDistance).toBeLessThanOrEqual(radius);
      }
    );
  },
});
