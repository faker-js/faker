import { expect, it } from 'vitest';
import { fakeCommercePrice } from '../../../src/modules/commerce/price';
import { fakeHelpersMultiple } from '../../../src/modules/helpers/multiple';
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
      const actual = fakeCommercePrice(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(+actual).toBeGreaterThan(0);
      expect(+actual).toBeLessThanOrEqual(1000);
    });

    it('should use the default decimal location when not passing arguments', () => {
      const actual = fakeCommercePrice(fakerCore);

      const decimal = '.';
      const expected = actual.length - 3;

      const index = actual.indexOf(decimal);

      expect(
        index,
        `The expected location of the decimal is ${expected} but it was ${index} amount ${actual}`
      ).toBe(expected);
    });

    it('should not include a currency symbol by default', () => {
      const actual = fakeCommercePrice(fakerCore);

      expect(
        actual,
        'The expected match should not include a currency symbol'
      ).toMatch(/^[0-9.]+$/);
    });

    it('should handle negative amounts, but return 0', () => {
      const actual = fakeCommercePrice(fakerCore, { min: -200, max: -1 });

      expect(actual).toBeTruthy();
      expect(actual, 'the amount should equal 0').toBe('0');
    });

    it('should handle argument dec', () => {
      const actual = fakeCommercePrice(fakerCore, {
        min: 100,
        max: 100,
        dec: 1,
      });

      expect(actual).toBeTruthy();
      expect(actual, 'the price should equal 100.0').toBe('100.0');
    });

    it('should handle argument dec = 0', () => {
      const actual = fakeCommercePrice(fakerCore, {
        min: 100,
        max: 100,
        dec: 0,
      });

      expect(actual).toBeTruthy();
      expect(actual, 'the price should equal 100').toBe('100');
    });

    it('should return decimal values between min and max', () => {
      const actuals = fakeHelpersMultiple(
        fakerCore,
        () => fakeCommercePrice(fakerCore, { min: 1, max: 1.1, dec: 2 }),
        { count: 50 }
      );

      for (const actual of actuals) {
        const parsedPrice = Number.parseFloat(actual);

        expect(parsedPrice).toBeLessThanOrEqual(1.1);
        expect(parsedPrice).toBeGreaterThanOrEqual(1);
      }
    });

    it('should return values with three decimal places between min and max', () => {
      const actuals = fakeHelpersMultiple(
        fakerCore,
        () => fakeCommercePrice(fakerCore, { min: 0.001, max: 0.009, dec: 3 }),
        { count: 50 }
      );

      for (const actual of actuals) {
        const parsedPrice = Number.parseFloat(actual);

        expect(parsedPrice).toBeLessThanOrEqual(0.009);
        expect(parsedPrice).toBeGreaterThanOrEqual(0.001);
      }
    });
  },
});
