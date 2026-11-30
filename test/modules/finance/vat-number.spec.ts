import type { VATCountryCode } from 'validator';
import { isVAT } from 'validator';
import { expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { FakerError } from '../../../src/errors/faker-error';
import type { VatNumberCountryCode } from '../../../src/modules/finance/vat-number';
import {
  fakeFinanceVatNumber,
  vatNumberCountryCodes,
  vatNumberFormats,
} from '../../../src/modules/finance/vat-number';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFinanceVatNumber, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with countryCode option', { countryCode: 'DE' })
      .capture('with a variable length countryCode option', {
        countryCode: 'RO',
      });
  },
  seeded: (fakerCore) => {
    // Exclude Spanish until validatorjs/validator.js#2849
    // Exclude Portuguese because it verifies the check digit, which is random here.
    // TODO @rodrigobnogueira 2026-09-10: implement the check digit calculation for PT
    const CHECKED_BY_VALIDATOR = vatNumberCountryCodes.filter(
      (code) => !['ES', 'PT'].includes(code)
    );

    it.each(CHECKED_BY_VALIDATOR)(
      'should return a valid VAT number for %s',
      (country) => {
        const actual = fakeFinanceVatNumber(fakerCore, {
          countryCode: country,
        });

        expect(actual).toStartWith(country); // Validator treats this as optional
        expect(actual).toSatisfy((value: string) =>
          isVAT(value, country as VATCountryCode)
        );
      }
    );

    it.each(Object.entries(vatNumberFormats))(
      'should expand the %s pattern rather than emit it literally',
      (countryCode, patterns) => {
        const alternatives = [patterns].flat();

        for (let i = 0; i < 10; i++) {
          const actual = fakeFinanceVatNumber(fakerCore, {
            countryCode: countryCode as VatNumberCountryCode,
          });

          expect(
            alternatives.some((alternative) =>
              new RegExp(`^${alternative}$`).test(actual)
            )
          ).toBe(true);
          expect(actual).toMatch(/^[A-Z0-9]+$/);
        }
      }
    );

    it('should return a VAT number of a supported country', () => {
      const actual = fakeFinanceVatNumber(fakerCore);
      const country = actual.slice(0, 2);

      expect(vatNumberCountryCodes).toContain(country);
    });

    it('should accept the GR ISO code and emit the EL prefix Greek numbers use', () => {
      const actual = fakeFinanceVatNumber(fakerCore, { countryCode: 'GR' });

      expect(actual).toStartWith('EL');
    });

    it.each(['XX', ''])(
      'should throw for the unsupported country code %j',
      (countryCode) => {
        expect(() =>
          fakeFinanceVatNumber(fakerCore, {
            countryCode: countryCode as VatNumberCountryCode,
          })
        ).toThrow(new FakerError(`Country code ${countryCode} not supported.`));
      }
    );
  },
  manual: () => {
    // One generated value per country. A diff here means the output changed:
    // check it against that country's pattern before accepting it.
    it('should generate a stable VAT number per country', () => {
      const fakerCore = createFakerCore({ seed: 42 });

      const actual = Object.fromEntries(
        Object.keys(vatNumberFormats).map((countryCode) => [
          countryCode,
          fakeFinanceVatNumber(fakerCore, {
            countryCode: countryCode as VatNumberCountryCode,
          }),
        ])
      );

      expect(actual).toMatchSnapshot();
    });
  },
});
