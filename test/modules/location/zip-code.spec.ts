import { expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { FakerError } from '../../../src/errors/faker-error';
import { en, en_CA, en_NG, en_US, fr, fr_CA, nl } from '../../../src/locales';
import { fakeLocationZipCode } from '../../../src/modules/location/zip-code';
import { testsFor } from '../../support/tests-for';

testsFor(fakeLocationZipCode, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with string', '###')
      .capture('with format option', { format: '###-###' });
  },
  seeded: (fakerCore) => {
    it('returns random zipCode', () => {
      const zipCode = fakeLocationZipCode(fakerCore);

      expect(zipCode).toBeTypeOf('string');
    });
    it('returns random zipCode - user specified format', () => {
      const zipCode1 = fakeLocationZipCode(fakerCore, { format: '?#? #?#' });

      expect(zipCode1).toMatch(/^[A-Za-z]\d[A-Za-z]\s\d[A-Za-z]\d$/);

      // try another format
      const zipCode2 = fakeLocationZipCode(fakerCore, { format: '###-###' });

      expect(zipCode2).toMatch(/^\d{3}-\d{3}$/);
    });

    it('should throw when definitions.location.postcode_by_state not set', () => {
      expect(() => fakeLocationZipCode(fakerCore, { state: 'XX' })).toThrow(
        new FakerError(
          `The locale data for 'location.postcode_by_state' are missing in this locale.
  If this is a custom Faker instance, please make sure all required locales are used e.g. '[de_AT, de, en, base]'.
  Please contribute the missing data to the project or use a locale/Faker instance that has these data.
  For more information see https://fakerjs.dev/guide/localization.html`
        )
      );
    });
  },
  manual: () => {
    it('returns zipCode with proper locale format', () => {
      const fakerCore = createFakerCore({ locale: en_CA });
      // we'll use the en_CA locale..
      const actual = fakeLocationZipCode(fakerCore);

      expect(actual).toMatch(/^[A-Za-z]\d[A-Za-z]\s?\d[A-Za-z]\d$/);
    });

    it('should not return forbidden letter combinations for nl locale', () => {
      // The letter combinations 'SS', 'SD' and 'SA' are not used in Dutch
      // postal codes. See https://github.com/faker-js/faker/issues/3368
      const fakerCore = createFakerCore({ locale: nl });
      for (let i = 0; i < 1000; i++) {
        const actual = fakeLocationZipCode(fakerCore);

        expect(actual).toMatch(/^[1-9]\d{3} [A-Z]{2}$/);
        expect(actual.slice(-2)).not.toBeOneOf(['SS', 'SD', 'SA']);
      }
    });

    it('should only return valid letters for en_CA locale', () => {
      // Canadian postal codes never use the letters D, F, I, O, Q and U,
      // and never use W or Z as the first letter.
      // See https://github.com/faker-js/faker/issues/1416
      const fakerCore = createFakerCore({ locale: en_CA });
      for (let i = 0; i < 1000; i++) {
        const actual = fakeLocationZipCode(fakerCore);

        expect(actual).toMatch(
          /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z] \d[ABCEGHJ-NPRSTV-Z]\d$/
        );
      }
    });

    it('should only return valid letters for fr_CA locale', () => {
      // Same rules as en_CA, see https://github.com/faker-js/faker/issues/1416
      const fakerCore = createFakerCore({ locale: fr_CA });
      for (let i = 0; i < 1000; i++) {
        const actual = fakeLocationZipCode(fakerCore);

        expect(actual).toMatch(
          /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z] \d[ABCEGHJ-NPRSTV-Z]\d$/
        );
      }
    });

    it('should return the NIPOST postcode format for en_NG locale', () => {
      // Nigerian postcodes look like 'EK-01-A03-FK-01'.
      // The LGA and the unit run from 01 to 99, and the district has 3 letters or digits.
      // See https://docs.postcode.gov.ng/concepts/postcode-format
      const fakerCore = createFakerCore({ locale: en_NG });
      for (let i = 0; i < 1000; i++) {
        const actual = fakeLocationZipCode(fakerCore);

        expect(actual).toMatch(
          /^[A-Z]{2}-(0[1-9]|[1-9]\d)-[\dA-Z]{3}-[A-Z]{2}-(0[1-9]|[1-9]\d)$/
        );
      }
    });

    it('should only return valid department prefixes for fr locale', () => {
      // French postal codes use department prefixes 01-95 (metropolitan)
      // and 971-978/984/986-989 (overseas); 00xxx, 96xxx and 99xxx are not
      // assigned. See https://github.com/faker-js/faker/issues/3550
      const overseas = new Set([
        971, 972, 973, 974, 975, 976, 977, 978, 984, 986, 987, 988, 989,
      ]);

      const fakerCore = createFakerCore({ locale: fr });
      for (let i = 0; i < 1000; i++) {
        const actual = fakeLocationZipCode(fakerCore);

        expect(actual).toMatch(/^\d{5}$/);
        const department = Number(actual.slice(0, 2));
        const isMetropolitan = department >= 1 && department <= 95;
        const isOverseas = overseas.has(Number(actual.slice(0, 3)));
        expect(isMetropolitan || isOverseas).toBe(true);
      }
    });

    it.each([
      ['IL', 60001, 62999],
      ['GA', 30001, 31999],
      ['WA', 98001, 99403],
    ])('returns zipCode valid for state %s', (state, lower, upper) => {
      const fakerCore = createFakerCore({ locale: en_US });
      const actual = +fakeLocationZipCode(fakerCore, { state });

      expect(actual).toBeGreaterThanOrEqual(lower);
      expect(actual).toBeLessThanOrEqual(upper);
    });

    it('should return a zip code with length 5 for ZIP codes that start with 0', () => {
      const fakerCore = createFakerCore({ locale: en_US });
      const actual = fakeLocationZipCode(fakerCore, { state: 'NH' });

      expect(actual).toHaveLength(5);
    });

    it('should throw when definitions.location.postcode_by_state[state] is unknown', () => {
      const fakerCore = createFakerCore({ locale: en_US });

      expect(() => fakeLocationZipCode(fakerCore, { state: 'XX' })).toThrow(
        new FakerError('No zip code definition found for state "XX"')
      );
    });
  },
});
