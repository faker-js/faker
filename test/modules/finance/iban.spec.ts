import isCreditCard from 'validator/lib/isCreditCard';
import isLuhnNumber from 'validator/lib/isLuhnNumber';
import { describe, expect, it } from 'vitest';
import { allLocales } from '../../../src';
import { FakerError } from '../../../src/errors/faker-error';
import { ibanLib } from '../../../src/modules/finance/_iban-lib';
import { fakeFinanceCreditCardNumber } from '../../../src/modules/finance/credit-card-number';
import { fakeFinanceIban } from '../../../src/modules/finance/iban';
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

testsFor(fakeFinanceIban, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with formatted option', { formatted: true })
      .capture('with formatted and countryCode option', {
        formatted: true,
        countryCode: 'DE',
      });
  },
  seeded: (fakerCore) => {
    it('should return a random yet formally correct IBAN number', () => {
      const iban = fakeFinanceIban(fakerCore);
      const bban = iban.substring(4) + iban.substring(0, 4);

      expect(
        ibanLib.mod97(ibanLib.toDigitString(bban)),
        'the result should be equal to 1'
      ).toBe(1);
    });

    it('should return a specific and formally correct IBAN number', () => {
      const iban = fakeFinanceIban(fakerCore, {
        formatted: false,
        countryCode: 'DE',
      });
      const bban = iban.substring(4) + iban.substring(0, 4);
      const countryCode = iban.substring(0, 2);

      expect(countryCode).toBe('DE');
      expect(
        ibanLib.mod97(ibanLib.toDigitString(bban)),
        'the result should be equal to 1'
      ).toBe(1);
    });

    it.each(['AA', 'EU'])(
      'throws an error for unsupported country code "%s"',
      (unsupportedCountryCode) =>
        expect(() =>
          fakeFinanceIban(fakerCore, {
            formatted: false,
            countryCode: unsupportedCountryCode,
          })
        ).toThrow(
          new FakerError(
            `Country code ${unsupportedCountryCode} not supported.`
          )
        )
    );
  },
});
