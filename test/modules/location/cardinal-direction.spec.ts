import { describe, expect, it } from 'vitest';
import { allLocales } from '../../../src';
import { fakeLocationCardinalDirection } from '../../../src/modules/location/cardinal-direction';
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

testsFor(fakeLocationCardinalDirection, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with abbreviated option', { abbreviated: true });
  },
  seeded: (fakerCore) => {
    it('returns abbreviation when abbreviated is true', () => {
      const cardinalDirection = fakeLocationCardinalDirection(fakerCore, {
        abbreviated: true,
      });
      const expectedType = 'string';
      const cardinalDirectionLength = cardinalDirection.length;
      const prefixErrorMessage =
        'The cardinal direction when abbreviated is true should';

      expect(
        cardinalDirection,
        `${prefixErrorMessage} be of type ${expectedType}. Current is ${typeof cardinalDirection}`
      ).toBeTypeOf(expectedType);
      expect(cardinalDirectionLength).toBeLessThanOrEqual(2);
    });
  },
});
