import type { VATCountryCode } from 'validator';
import { isVAT } from 'validator';
import isCreditCard from 'validator/lib/isCreditCard';
import isLuhnNumber from 'validator/lib/isLuhnNumber';
import { describe, expect, it } from 'vitest';
import { allLocales } from '../../../src';
import { FakerError } from '../../../src/errors/faker-error';
import { fakeFinanceCreditCardNumber } from '../../../src/modules/finance/credit-card-number';
import {
  vatNumberCountryCodes,
  vatNumberFormats,
} from '../../../src/modules/finance/vat-number';
import type { VatNumberCountryCode } from '../../../src/modules/finance/vat-number';
import { fakeFinanceVatNumber } from '../../../src/modules/finance/vat-number';
import { testsFor } from '../../support/tests-for';

describe('finance locale data', () => {
  // Dedicated type for readability purposes
  type KnownProvider = Exclude<
    Parameters<typeof isCreditCard>[1],
    undefined
  >['provider'];

  function getKnownProvider(value: string | undefined): KnownProvider {
    // taken from definitions of validatorjs:
    // https://github.com/validatorjs/validator.js/blob/72573b3d1d8ab2e6575e6bba1cbe2b01f95f4935/src/lib/isCreditCard.js#L4-L12
    const providers: Record<string, KnownProvider> = {
      american_express: 'amex',
      diners_club: 'dinersclub',
      discover: 'discover',
      jcb: 'jcb',
      mastercard: 'mastercard',
      unionpay: 'unionpay',
      visa: 'visa',
    };

    const knownProvider = providers[value ?? ''];
    if (knownProvider == null) {
      throw new Error(
        `Issuer "${value}" is not a known provider for validatorjs. Because of that the validity of it's patterns can not be verified.`
      );
    }

    return knownProvider;
  }

  const localesWithData = Object.entries(allLocales).filter(
    ([, data]) => Object.keys(data.finance?.credit_card ?? {}).length > 0
  );
  describe.each(localesWithData)(`%s`, (_localeName, localeData) => {
    describe('credit cards', () => {
      describe('issuer', () => {
        describe.each(Object.entries(localeData.finance?.credit_card ?? {}))(
          '%s',
          (issuerName, issuerPatterns) => {
            function isCreditCardFromIssuer(value: string) {
              return isCreditCard(value, {
                provider: getKnownProvider(issuerName),
              });
            }

            it.each(issuerPatterns)(
              'pattern "%s" should generate a valid credit card number',
              (pattern) => {
                const result = fakeFinanceCreditCardNumber(fakerCore, pattern);
                expect(result).toSatisfy(isLuhnNumber);
                expect(result).toSatisfy(isCreditCardFromIssuer);
              }
            );
          }
        );
      });
    });
  });
});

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
      expect(
        fakeFinanceVatNumber(fakerCore, { countryCode: 'GR' })
      ).toStartWith('EL');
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
});
