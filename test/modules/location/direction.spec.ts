import { describe, expect, it } from 'vitest';
import { allLocales } from '../../../src';
import { fakeLocationDirection } from '../../../src/modules/location/direction';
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

testsFor(fakeLocationDirection, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with abbreviated option', { abbreviated: true });
  },
  seeded: (fakerCore) => {
    it('returns abbreviation when abbreviated is true', () => {
      const direction = fakeLocationDirection(fakerCore, { abbreviated: true });
      const lengthDirection = direction.length;
      const prefixErrorMessage =
        'The abbreviation of direction when abbreviated is true should';

      expect(
        direction,
        `${prefixErrorMessage} be of type string. Current is ${typeof direction}`
      ).toBeTypeOf('string');
      expect(lengthDirection).toBeLessThanOrEqual(2);
    });
  },
});
