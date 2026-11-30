import isISO31661Alpha2 from 'validator/lib/isISO31661Alpha2';
import isISO31661Alpha3 from 'validator/lib/isISO31661Alpha3';
import isISO31661Numeric from 'validator/lib/isISO31661Numeric';
import { describe, expect, it } from 'vitest';
import { allLocales } from '../../../src';
import { fakeLocationCountryCode } from '../../../src/modules/location/country-code';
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

testsFor(fakeLocationCountryCode, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with string alpha-2', 'alpha-2')
      .capture('with string alpha-3', 'alpha-3')
      .capture('with string numeric', 'numeric')
      .capture('with variant option alpha-2', { variant: 'alpha-2' })
      .capture('with variant option alpha-3', { variant: 'alpha-3' })
      .capture('with variant option numeric', { variant: 'numeric' });
  },
  seeded: (fakerCore) => {
    it('returns random alpha-2 countryCode', () => {
      const countryCode = fakeLocationCountryCode(fakerCore, 'alpha-2');

      expect(countryCode).toBeTruthy();
      expect(countryCode).toMatch(/^[A-Z]{2}$/);
      expect(countryCode).toSatisfy(isISO31661Alpha2);
    });

    it('returns random alpha-3 countryCode', () => {
      const countryCode = fakeLocationCountryCode(fakerCore, 'alpha-3');

      expect(countryCode).toBeTruthy();
      expect(countryCode).toMatch(/^[A-Z]{3}$/);
      expect(countryCode).toSatisfy(isISO31661Alpha3);
    });

    it('returns random numeric countryCode', () => {
      const countryCode = fakeLocationCountryCode(fakerCore, 'numeric');

      expect(countryCode).toBeTruthy();
      expect(countryCode).toMatch(/^\d{3}$/);
      expect(countryCode).toSatisfy(isISO31661Numeric);
    });
  },
});
