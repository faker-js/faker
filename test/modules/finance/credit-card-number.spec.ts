import isCreditCard from 'validator/lib/isCreditCard';
import isLuhnNumber from 'validator/lib/isLuhnNumber';
import { describe, expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { allLocales, en, zh_CN } from '../../../src/locales';
import { fakeFinanceCreditCardNumber } from '../../../src/modules/finance/credit-card-number';
import { luhnCheck } from '../../../src/modules/helpers/_luhn-check';
import { fakeNumberInt } from '../../../src/modules/number/int';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFinanceCreditCardNumber, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with issuer', 'visa')
      .capture('with issuer option visa', { issuer: 'visa' })
      .capture('with issuer option mastercard', { issuer: 'mastercard' });
  },
  seeded: (fakerCore) => {
    it('should return a random credit card number', () => {
      let actual = fakeFinanceCreditCardNumber(fakerCore);
      actual = actual.replaceAll(/\D/g, ''); // remove formatting

      expect(actual.length).toBeGreaterThanOrEqual(13);
      expect(actual.length).toBeLessThanOrEqual(20);
      expect(actual).toMatch(/^\d{13,20}$/);
      expect(actual).toSatisfy(luhnCheck);
    });

    it('should return a valid credit card number', () => {
      expect(fakeFinanceCreditCardNumber(fakerCore, '')).toSatisfy(luhnCheck);
      expect(fakeFinanceCreditCardNumber(fakerCore)).toSatisfy(luhnCheck);
      expect(fakeFinanceCreditCardNumber(fakerCore, 'visa')).toSatisfy(
        luhnCheck
      );
      expect(fakeFinanceCreditCardNumber(fakerCore, 'mastercard')).toSatisfy(
        luhnCheck
      );
      expect(fakeFinanceCreditCardNumber(fakerCore, 'discover')).toSatisfy(
        luhnCheck
      );
      expect(fakeFinanceCreditCardNumber(fakerCore)).toSatisfy(luhnCheck);
      expect(fakeFinanceCreditCardNumber(fakerCore)).toSatisfy(luhnCheck);
    });

    it('should return a correct credit card number when issuer provided', () => {
      //TODO: implement checks for each format with regexp
      const visa = fakeFinanceCreditCardNumber(fakerCore, 'visa');
      expect(visa).toMatch(/^4(([0-9]){12}|([0-9]){3}(-([0-9]){4}){3})$/);
      expect(visa).toSatisfy(luhnCheck);

      const mastercard = fakeFinanceCreditCardNumber(fakerCore, 'mastercard');
      expect(mastercard).toSatisfy((value) =>
        isCreditCard(value as string, { provider: 'mastercard' })
      );
      expect(mastercard).toSatisfy(luhnCheck);

      const discover = fakeFinanceCreditCardNumber(fakerCore, 'discover');
      expect(discover).toSatisfy(luhnCheck);

      const american_express = fakeFinanceCreditCardNumber(
        fakerCore,
        'american_express'
      );
      expect(american_express).toSatisfy(luhnCheck);

      const diners_club = fakeFinanceCreditCardNumber(fakerCore, 'diners_club');
      expect(diners_club).toSatisfy(luhnCheck);

      const jcb = fakeFinanceCreditCardNumber(fakerCore, 'jcb');
      expect(jcb).toSatisfy(luhnCheck);

      const maestro = fakeFinanceCreditCardNumber(fakerCore, 'maestro');
      expect(maestro).toSatisfy(luhnCheck);
    });

    it('should return custom formatted strings', () => {
      let actual = fakeFinanceCreditCardNumber(fakerCore, '###-###-##L');

      expect(actual).toMatch(/^\d{3}-\d{3}-\d{3}$/);
      expect(actual).toSatisfy(luhnCheck);

      actual = fakeFinanceCreditCardNumber(fakerCore, '234[5-9]#{999}L');

      expect(actual).toMatch(/^234[5-9]\d{1000}$/);
      expect(actual).toSatisfy(luhnCheck);
    });
  },
  manual: () => {
    it('should generate a valid union pay credit card', () => {
      const fakerCore = createFakerCore({ locale: zh_CN });
      const actual = fakeFinanceCreditCardNumber(fakerCore, 'unionpay');

      expect(actual).toSatisfy(luhnCheck);
      expect(actual).toSatisfy((value) =>
        isCreditCard(value as string, { provider: 'unionpay' })
      );
    });

    it('should ignore case for issuer', () => {
      const fakerCore = createFakerCore({ locale: en });
      const seed = fakeNumberInt(fakerCore);
      fakerCore.randomizer.seed(seed);
      const actualNonLowerCase = fakeFinanceCreditCardNumber(fakerCore, 'ViSa');

      fakerCore.randomizer.seed(seed);
      const actualLowerCase = fakeFinanceCreditCardNumber(fakerCore, 'visa');

      expect(actualNonLowerCase).toBe(actualLowerCase);
    });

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

      const fakerCore = createFakerCore({ locale: en });

      describe.each(localesWithData)(`%s`, (_localeName, localeData) => {
        describe('credit cards', () => {
          describe('issuer', () => {
            describe.each(
              Object.entries(localeData.finance?.credit_card ?? {})
            )('%s', (issuerName, issuerPatterns) => {
              function isCreditCardFromIssuer(value: string) {
                return isCreditCard(value, {
                  provider: getKnownProvider(issuerName),
                });
              }

              it.each(issuerPatterns)(
                'pattern "%s" should generate a valid credit card number',
                (pattern) => {
                  const actual = fakeFinanceCreditCardNumber(
                    fakerCore,
                    pattern
                  );
                  expect(actual).toSatisfy(isLuhnNumber);
                  expect(actual).toSatisfy(isCreditCardFromIssuer);
                }
              );
            });
          });
        });
      });
    });
  },
});
