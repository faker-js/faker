import { expect, it } from 'vitest';
import { fakeCommercePrice } from '../../../src/modules/commerce/price';
import { testsFor } from '../../support/tests-for';
import { times } from '../../support/times';

function extractSignificantDigits(price: number): number {
  const str = Math.abs(price).toString();
  const digits = str.replace('.', '').replace(/0+$/, '');
  return digits.length;
}

testsFor(fakeCommercePrice, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with min option', { min: 42 })
      .capture('with max option', { max: 1337 })
      .capture('with min and max option', { min: 50, max: 100 })
      .capture('with float min and float max option', { min: 1, max: 1.1 })
      .capture('with min and max and significant digits option', {
        min: 50,
        max: 100,
        significantDigits: 4,
      });
  },
  seeded: (fakerCore) => {
    it.each([0, 11, 1.5])(
      'should reject significantDigits = %s',
      (significantDigits) => {
        expect(() =>
          fakeCommercePrice(fakerCore, { significantDigits })
        ).toThrow('significantDigits must be an integer between 1 and 10.');
      }
    );

    it('should use the default range when not passing arguments', () => {
      const actual = fakeCommercePrice(fakerCore);

      expect(actual).toBeTypeOf('number');
      expect(actual).toBeGreaterThanOrEqual(1);
      expect(actual).toBeLessThanOrEqual(1000);
    });

    it.each(times(50))('should return values between min and max', () => {
      const actual = fakeCommercePrice(fakerCore, {
        min: 1,
        max: 1.1,
        significantDigits: 4,
      });

      expect(actual).toBeGreaterThanOrEqual(1);
      expect(actual).toBeLessThanOrEqual(1.1);
    });

    it.each(times(50))(
      'should return values between small decimal bounds',
      () => {
        const actual = fakeCommercePrice(fakerCore, {
          min: 0.001,
          max: 0.009,
          significantDigits: 3,
        });

        expect(actual).toBeGreaterThanOrEqual(0.001);
        expect(actual).toBeLessThanOrEqual(0.009);
      }
    );

    it('should return 0 when min and max are 0', () => {
      const actual = fakeCommercePrice(fakerCore, { min: 0, max: 0 });

      expect(actual).toBe(0);
    });

    it('should handle significantDigits when min and max are equal', () => {
      const actual = fakeCommercePrice(fakerCore, {
        min: 100,
        max: 100,
        significantDigits: 4,
      });

      expect(actual).toBe(100);
    });

    it('should handle significantDigits = 1 with small ranges', () => {
      const actual = fakeCommercePrice(fakerCore, {
        min: 100,
        max: 190,
        significantDigits: 1,
      });

      expect(actual).toBe(100);
    });

    it.each(Array.from({ length: 10 }, (_, i) => i + 1))(
      'should correctly apply significantDigits = %s',
      (significantDigits) => {
        const buckets = Array.from({ length: significantDigits }, () => 0);
        for (let i = 0; i < 100; i++) {
          const actual = fakeCommercePrice(fakerCore, {
            min: -1_000_000,
            max: 1_000_000,
            significantDigits,
          });
          buckets[extractSignificantDigits(actual) - 1]++;
        }

        expect(buckets[significantDigits - 1]).toBeGreaterThan(80);
      }
    );
  },
});
