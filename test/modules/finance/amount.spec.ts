import { expect, it } from 'vitest';
import { fakeFinanceAmount } from '../../../src/modules/finance/amount';
import { testsFor } from '../../support/tests-for';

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
      const actual = fakeFinanceAmount(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(+actual).toBeGreaterThanOrEqual(0);
      expect(+actual).toBeLessThanOrEqual(1000);
    });

    //TODO: add support for more currency and decimal options
    it('should not include a currency symbol by default', () => {
      const actual = fakeFinanceAmount(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(
        actual,
        'The expected match should not include a currency symbol'
      ).toMatch(/^[0-9.]+$/);
    });

    it('should handle negative amounts', () => {
      const actual = fakeFinanceAmount(fakerCore, { min: -200, max: -1 });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(+actual).toBeLessThanOrEqual(-1);
      expect(+actual).toBeGreaterThanOrEqual(-200);
    });

    it('should use the default dec', () => {
      const actual = fakeFinanceAmount(fakerCore, { min: 100, max: 100 });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toBe('100.00');
    });

    it('should handle argument dec', () => {
      const actual = fakeFinanceAmount(fakerCore, {
        min: 100,
        max: 100,
        dec: 1,
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toBe('100.0');
    });

    it('should handle argument dec = 0', () => {
      const actual = fakeFinanceAmount(fakerCore, {
        min: 100,
        max: 100,
        dec: 0,
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toBe('100');
    });

    it.each([false, undefined])(
      'should return unformatted if autoformat is %s',
      (autoFormat) => {
        const number = 6000;
        const actual = fakeFinanceAmount(fakerCore, {
          min: number,
          max: number,
          dec: 0,
          autoFormat,
        });

        expect(actual).toBe(number.toString());
      }
    );

    it('should return the number formatted on the current locale', () => {
      const number = 6000;
      const decimalPlaces = 2;
      const expected = number.toLocaleString(undefined, {
        minimumFractionDigits: decimalPlaces,
      });

      const actual = fakeFinanceAmount(fakerCore, {
        min: number,
        max: number,
        dec: decimalPlaces,
        autoFormat: true,
      });

      expect(actual).toStrictEqual(expected);
    });
  },
});
