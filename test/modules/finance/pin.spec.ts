import isCreditCard from 'validator/lib/isCreditCard';
import isLuhnNumber from 'validator/lib/isLuhnNumber';
import { describe, expect, it } from 'vitest';
import { allLocales } from '../../../src';
import { fakeFinanceCreditCardNumber } from '../../../src/modules/finance/credit-card-number';
import { fakeFinancePin } from '../../../src/modules/finance/pin';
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

testsFor(fakeFinancePin, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with length', 10)
      .capture('with length option', { length: 10 });
  },
  seeded: (fakerCore) => {
    it('should return a string', () => {
      const pin = fakeFinancePin(fakerCore);
      expect(pin).toBeTypeOf('string');
    });

    it('should contain only digits', () => {
      const pin = fakeFinancePin(fakerCore);
      expect(pin).toMatch(/^[0-9]+$/);
    });

    it('should default to a length of 4', () => {
      const pin = fakeFinancePin(fakerCore);
      expect(pin).toHaveLength(4);
    });

    it('should return a pin with the specified length', () => {
      const pin = fakeFinancePin(fakerCore, 5);
      expect(pin).toHaveLength(5);
    });

    it('should throw an error when length is less than 1', () => {
      expect(() => fakeFinancePin(fakerCore, -5)).toThrow(
        /^minimum length is 1$/
      );
    });
  },
});
