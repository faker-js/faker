import isISO31661Alpha2 from 'validator/lib/isISO31661Alpha2';
import isISO31661Alpha3 from 'validator/lib/isISO31661Alpha3';
import isISO31661Numeric from 'validator/lib/isISO31661Numeric';
import { expect, it } from 'vitest';
import base from '../../../src/locales/base';
import { fakeLocationCountryCode } from '../../../src/modules/location/country-code';
import { testsFor } from '../../support/tests-for';

testsFor(fakeLocationCountryCode, {
  fakerOptions: { locale: base },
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
      const actual = fakeLocationCountryCode(fakerCore, 'alpha-2');

      expect(actual).toBeTruthy();
      expect(actual).toMatch(/^[A-Z]{2}$/);
      expect(actual).toSatisfy(isISO31661Alpha2);
    });

    it('returns random alpha-3 countryCode', () => {
      const actual = fakeLocationCountryCode(fakerCore, 'alpha-3');

      expect(actual).toBeTruthy();
      expect(actual).toMatch(/^[A-Z]{3}$/);
      expect(actual).toSatisfy(isISO31661Alpha3);
    });

    it('returns random numeric countryCode', () => {
      const actual = fakeLocationCountryCode(fakerCore, 'numeric');

      expect(actual).toBeTruthy();
      expect(actual).toMatch(/^\d{3}$/);
      expect(actual).toSatisfy(isISO31661Numeric);
    });
  },
});
