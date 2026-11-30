import isCreditCard from 'validator/lib/isCreditCard';
import isLuhnNumber from 'validator/lib/isLuhnNumber';
import { describe, expect, it } from 'vitest';
import { allLocales } from '../../../src';
import { fakeFinanceAmount } from '../../../src/modules/finance/amount';
import { fakeFinanceCreditCardNumber } from '../../../src/modules/finance/credit-card-number';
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

testsFor(fakeFinanceAmount, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with min option', { min: 10 })
      .capture('with min and max option', { min: 10, max: 50 })
      .capture('with min, max and dec option', { min: 10, max: 50, dec: 5 })
      .capture('with min, max, dec and symbol option', {
        min: 10,
        max: 50,
        dec: 5,
        symbol: '#',
      })
      .capture('with min, max, dec, symbol and autoFormat option', {
        min: 10,
        max: 50,
        dec: 5,
        symbol: '#',
        autoFormat: false,
      });
  },
  seeded: (fakerCore) => {
    it('should use the default amounts when not passing arguments', () => {
      const amount = fakeFinanceAmount(fakerCore);

      expect(amount).toBeTruthy();
      expect(amount).toBeTypeOf('string');
      expect(+amount).toBeGreaterThanOrEqual(0);
      expect(+amount).toBeLessThanOrEqual(1000);
    });

    //TODO: add support for more currency and decimal options
    it('should not include a currency symbol by default', () => {
      const amount = fakeFinanceAmount(fakerCore);

      expect(amount).toBeTruthy();
      expect(amount).toBeTypeOf('string');
      expect(
        amount,
        'The expected match should not include a currency symbol'
      ).toMatch(/^[0-9.]+$/);
    });

    it('should handle negative amounts', () => {
      const amount = fakeFinanceAmount(fakerCore, { min: -200, max: -1 });

      expect(amount).toBeTruthy();
      expect(amount).toBeTypeOf('string');
      expect(+amount).toBeLessThanOrEqual(-1);
      expect(+amount).toBeGreaterThanOrEqual(-200);
    });

    it('should use the default dec', () => {
      const amount = fakeFinanceAmount(fakerCore, { min: 100, max: 100 });

      expect(amount).toBeTruthy();
      expect(amount).toBeTypeOf('string');
      expect(amount).toBe('100.00');
    });

    it('should handle argument dec', () => {
      const amount = fakeFinanceAmount(fakerCore, {
        min: 100,
        max: 100,
        dec: 1,
      });

      expect(amount).toBeTruthy();
      expect(amount).toBeTypeOf('string');
      expect(amount).toBe('100.0');
    });

    it('should handle argument dec = 0', () => {
      const amount = fakeFinanceAmount(fakerCore, {
        min: 100,
        max: 100,
        dec: 0,
      });

      expect(amount).toBeTruthy();
      expect(amount).toBeTypeOf('string');
      expect(amount).toBe('100');
    });

    it.each([false, undefined])(
      'should return unformatted if autoformat is %s',
      (autoFormat) => {
        const number = 6000;
        const amount = fakeFinanceAmount(fakerCore, {
          min: number,
          max: number,
          dec: 0,
          autoFormat,
        });

        expect(amount).toBe(number.toString());
      }
    );

    it('should return the number formatted on the current locale', () => {
      const number = 6000;
      const decimalPlaces = 2;
      const expected = number.toLocaleString(undefined, {
        minimumFractionDigits: decimalPlaces,
      });

      const amount = fakeFinanceAmount(fakerCore, {
        min: number,
        max: number,
        dec: decimalPlaces,
        autoFormat: true,
      });

      expect(amount).toStrictEqual(expected);
    });
  },
});
