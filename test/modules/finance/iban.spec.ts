import { expect, it } from 'vitest';
import { FakerError } from '../../../src/errors/faker-error';
import { ibanLib } from '../../../src/modules/finance/_iban-lib';
import { fakeFinanceIban } from '../../../src/modules/finance/iban';
import { testsFor } from '../../support/tests-for';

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
      const actual = fakeFinanceIban(fakerCore);
      const bban = actual.substring(4) + actual.substring(0, 4);

      expect(
        ibanLib.mod97(ibanLib.toDigitString(bban)),
        'the result should be equal to 1'
      ).toBe(1);
    });

    it('should return a specific and formally correct IBAN number', () => {
      const actual = fakeFinanceIban(fakerCore, {
        formatted: false,
        countryCode: 'DE',
      });
      const bban = actual.substring(4) + actual.substring(0, 4);
      const countryCode = actual.substring(0, 2);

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
