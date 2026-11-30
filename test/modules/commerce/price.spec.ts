import { expect, it } from 'vitest';
import { faker } from '../../../src';
import { fakeCommercePrice } from '../../../src/modules/commerce/price';
import { testsFor } from '../../support/tests-for';

testsFor(fakeCommercePrice, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with min option', { min: 42 })
      .capture('with max option', { max: 1337 })
      .capture('with min and max option', { min: 50, max: 100 })
      .capture('with float min and float max option', { min: 1, max: 1.1 })
      .capture('with min and max and decimals option', {
        min: 50,
        max: 100,
        dec: 4,
      })
      .capture('with min and max and decimals and symbol option', {
        min: 50,
        max: 100,
        dec: 4,
        symbol: '$',
      });
  },
  seeded: (fakerCore) => {
    it('should use the default amounts when not passing arguments', () => {
      const price = fakeCommercePrice(fakerCore);

      expect(price).toBeTruthy();
      expect(price).toBeTypeOf('string');
      expect(+price).toBeGreaterThan(0);
      expect(+price).toBeLessThanOrEqual(1000);
    });

    it('should use the default decimal location when not passing arguments', () => {
      const price = fakeCommercePrice(fakerCore);

      const decimal = '.';
      const expected = price.length - 3;

      const actual = price.indexOf(decimal);

      expect(
        actual,
        `The expected location of the decimal is ${expected} but it was ${actual} amount ${price}`
      ).toBe(expected);
    });

    it('should not include a currency symbol by default', () => {
      const amount = fakeCommercePrice(fakerCore);

      expect(
        amount,
        'The expected match should not include a currency symbol'
      ).toMatch(/^[0-9.]+$/);
    });

    it('should handle negative amounts, but return 0', () => {
      const amount = fakeCommercePrice(fakerCore, { min: -200, max: -1 });

      expect(amount).toBeTruthy();
      expect(amount, 'the amount should equal 0').toBe('0');
    });

    it('should handle argument dec', () => {
      const price = fakeCommercePrice(fakerCore, {
        min: 100,
        max: 100,
        dec: 1,
      });

      expect(price).toBeTruthy();
      expect(price, 'the price should equal 100.0').toBe('100.0');
    });

    it('should handle argument dec = 0', () => {
      const price = fakeCommercePrice(fakerCore, {
        min: 100,
        max: 100,
        dec: 0,
      });

      expect(price).toBeTruthy();
      expect(price, 'the price should equal 100').toBe('100');
    });

    it('should return decimal values between min and max', () => {
      const result = faker.helpers.multiple(
        () => fakeCommercePrice(fakerCore, { min: 1, max: 1.1, dec: 2 }),
        { count: 50 }
      );

      for (const price of result) {
        const parsedPrice = Number.parseFloat(price);

        expect(parsedPrice).toBeLessThanOrEqual(1.1);
        expect(parsedPrice).toBeGreaterThanOrEqual(1);
      }
    });

    it('should return values with three decimal places between min and max', () => {
      const result = faker.helpers.multiple(
        () => fakeCommercePrice(fakerCore, { min: 0.001, max: 0.009, dec: 3 }),
        { count: 50 }
      );

      for (const price of result) {
        const parsedPrice = Number.parseFloat(price);

        expect(parsedPrice).toBeLessThanOrEqual(0.009);
        expect(parsedPrice).toBeGreaterThanOrEqual(0.001);
      }
    });
  },
});
