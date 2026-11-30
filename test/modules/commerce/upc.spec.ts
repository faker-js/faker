import { isEAN } from 'validator';
import { expect, it } from 'vitest';
import { faker } from '../../../src';
import { fakeCommerceUpc } from '../../../src/modules/commerce/upc';
import { testsFor } from '../../support/tests-for';

/**
 * Helper function to verify UPC check digit
 *
 * @param upc The UPC string to verify.
 */
function verifyUPCCheckDigit(upc: string): boolean {
  if (!/^\d{12}$/.test(upc)) {
    return false;
  }

  return isEAN(`0${upc}`);
}

testsFor(fakeCommerceUpc, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with empty prefix', { prefix: '' })
      .capture('with single digit prefix', { prefix: '0' })
      .capture('with 5 digit prefix', { prefix: '01234' })
      .capture('with 11 digit prefix', { prefix: '01234567890' });
  },
  seeded: (fakerCore) => {
    it('should return a 12-digit UPC-A string when not passing arguments', () => {
      const upc = fakeCommerceUpc(fakerCore);

      expect(upc).toBeTruthy();
      expect(upc).toBeTypeOf('string');
      expect(upc, 'UPC should be exactly 12 digits').toHaveLength(12);
      expect(upc, 'UPC should contain only digits').toMatch(/^\d{12}$/);
      expect(verifyUPCCheckDigit(upc), 'UPC check digit should be valid').toBe(
        true
      );
    });

    it('should return a 12-digit UPC-A string with empty prefix', () => {
      const upc = fakeCommerceUpc(fakerCore, { prefix: '' });

      expect(upc).toBeTruthy();
      expect(upc).toBeTypeOf('string');
      expect(upc, 'UPC should be exactly 12 digits').toHaveLength(12);
      expect(upc, 'UPC should contain only digits').toMatch(/^\d{12}$/);
      expect(verifyUPCCheckDigit(upc), 'UPC check digit should be valid').toBe(
        true
      );
    });

    it('should return a 12-digit UPC-A string with single digit prefix', () => {
      const prefix = '0';
      const upc = fakeCommerceUpc(fakerCore, { prefix });

      expect(upc).toBeTruthy();
      expect(upc).toBeTypeOf('string');
      expect(upc, 'UPC should be exactly 12 digits').toHaveLength(12);
      expect(upc, 'UPC should contain only digits').toMatch(/^\d{12}$/);
      expect(
        upc.startsWith(prefix),
        'UPC should start with the provided prefix'
      ).toBe(true);
      expect(verifyUPCCheckDigit(upc), 'UPC check digit should be valid').toBe(
        true
      );
    });

    it('should return a 12-digit UPC-A string with 5-digit prefix', () => {
      const prefix = '01234';
      const upc = fakeCommerceUpc(fakerCore, { prefix });

      expect(upc).toBeTruthy();
      expect(upc).toBeTypeOf('string');
      expect(upc, 'UPC should be exactly 12 digits').toHaveLength(12);
      expect(upc, 'UPC should contain only digits').toMatch(/^\d{12}$/);
      expect(
        upc.startsWith(prefix),
        'UPC should start with the provided prefix'
      ).toBe(true);
      expect(verifyUPCCheckDigit(upc), 'UPC check digit should be valid').toBe(
        true
      );
    });

    it('should return a 12-digit UPC-A string with 11-digit prefix', () => {
      const prefix = '01234567890';
      const upc = fakeCommerceUpc(fakerCore, { prefix });

      expect(upc).toBe('012345678905');
    });

    it('should handle prefix with leading zeros', () => {
      const prefix = '00000';
      const upc = fakeCommerceUpc(fakerCore, { prefix });

      expect(upc).toBeTruthy();
      expect(upc, 'UPC should be exactly 12 digits').toHaveLength(12);
      expect(upc.startsWith(prefix)).toBe(true);
      expect(verifyUPCCheckDigit(upc)).toBe(true);
    });

    it('should generate valid UPCs with various prefix lengths', () => {
      const prefixLengths = [0, 1, 2, 5, 8, 11];

      for (const length of prefixLengths) {
        const prefix = length > 0 ? '0'.repeat(length) : '';
        const upc = fakeCommerceUpc(fakerCore, { prefix });

        expect(
          upc,
          `UPC with prefix length ${length} should be 12 digits`
        ).toHaveLength(12);
        expect(
          verifyUPCCheckDigit(upc),
          `UPC with prefix length ${length} should have valid check digit`
        ).toBe(true);
        if (prefix) {
          expect(
            upc.startsWith(prefix),
            `UPC should start with prefix of length ${length}`
          ).toBe(true);
        }
      }
    });

    it('should throw FakerError when prefix contains non-digit characters', () => {
      expect(() => {
        fakeCommerceUpc(fakerCore, { prefix: 'abc' });
      }).toThrow('Prefix must contain only numeric digits');

      expect(() => {
        fakeCommerceUpc(fakerCore, { prefix: '123abc' });
      }).toThrow('Prefix must contain only numeric digits');

      expect(() => {
        fakeCommerceUpc(fakerCore, { prefix: '12-34' });
      }).toThrow('Prefix must contain only numeric digits');

      expect(() => {
        fakeCommerceUpc(fakerCore, { prefix: ' 123' });
      }).toThrow('Prefix must contain only numeric digits');
    });

    it('should throw FakerError when prefix is longer than 11 digits', () => {
      expect(() => {
        fakeCommerceUpc(fakerCore, { prefix: '012345678901' });
      }).toThrow('Prefix must be at most 11 numeric digits');

      expect(() => {
        fakeCommerceUpc(fakerCore, { prefix: '012345678901234' });
      }).toThrow('Prefix must be at most 11 numeric digits');
    });

    it('should throw FakerError with correct error message for invalid prefix types', () => {
      expect(() => {
        fakeCommerceUpc(fakerCore, { prefix: '12a' });
      }).toThrow('Prefix must contain only numeric digits');

      expect(() => {
        fakeCommerceUpc(fakerCore, { prefix: '012345678901' });
      }).toThrow('Prefix must be at most 11 numeric digits');
    });

    it('should generate valid UPCs that pass check digit validation for multiple calls', () => {
      const results = faker.helpers.multiple(() => fakeCommerceUpc(fakerCore), {
        count: 100,
      });

      for (const upc of results) {
        expect(upc).toHaveLength(12);
        expect(upc).toMatch(/^\d{12}$/);
        expect(verifyUPCCheckDigit(upc)).toBe(true);
      }
    });
  },
});
