import isEAN from 'validator/lib/isEAN';
import { expect, it } from 'vitest';
import { fakeCommerceUpc } from '../../../src/modules/commerce/upc';
import { fakeHelpersMultiple } from '../../../src/modules/helpers/multiple';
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
      const actual = fakeCommerceUpc(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toHaveLength(12);
      expect(actual).toMatch(/^\d{12}$/);
      expect(actual).toSatisfy(verifyUPCCheckDigit);
    });

    it('should return a 12-digit UPC-A string with empty prefix', () => {
      const actual = fakeCommerceUpc(fakerCore, { prefix: '' });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toHaveLength(12);
      expect(actual).toMatch(/^\d{12}$/);
      expect(actual).toSatisfy(verifyUPCCheckDigit);
    });

    it('should return a 12-digit UPC-A string with single digit prefix', () => {
      const prefix = '0';
      const actual = fakeCommerceUpc(fakerCore, { prefix });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toHaveLength(12);
      expect(actual).toMatch(/^\d{12}$/);
      expect(actual).toStartWith(prefix);
      expect(actual).toSatisfy(verifyUPCCheckDigit);
    });

    it('should return a 12-digit UPC-A string with 5-digit prefix', () => {
      const prefix = '01234';
      const actual = fakeCommerceUpc(fakerCore, { prefix });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toHaveLength(12);
      expect(actual).toMatch(/^\d{12}$/);
      expect(actual).toStartWith(prefix);
      expect(actual).toSatisfy(verifyUPCCheckDigit);
    });

    it('should return a 12-digit UPC-A string with 11-digit prefix', () => {
      const prefix = '01234567890';
      const actual = fakeCommerceUpc(fakerCore, { prefix });

      expect(actual).toBe('012345678905');
    });

    it('should handle prefix with leading zeros', () => {
      const prefix = '00000';
      const actual = fakeCommerceUpc(fakerCore, { prefix });

      expect(actual).toBeTruthy();
      expect(actual).toHaveLength(12);
      expect(actual).toStartWith(prefix);
      expect(actual).toSatisfy(verifyUPCCheckDigit);
    });

    it('should generate valid UPCs with various prefix lengths', () => {
      const prefixLengths = [0, 1, 2, 5, 8, 11];

      for (const length of prefixLengths) {
        const prefix = length > 0 ? '0'.repeat(length) : '';
        const actual = fakeCommerceUpc(fakerCore, { prefix });

        expect(actual).toHaveLength(12);
        expect(actual).toStartWith(prefix);
        expect(actual).toSatisfy(verifyUPCCheckDigit);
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
      const actuals = fakeHelpersMultiple(
        fakerCore,
        () => fakeCommerceUpc(fakerCore),
        {
          count: 100,
        }
      );

      for (const actual of actuals) {
        expect(actual).toBeTypeOf('string');
        expect(actual).toHaveLength(12);
        expect(actual).toMatch(/^\d{12}$/);
        expect(actual).toSatisfy(verifyUPCCheckDigit);
      }
    });
  },
});
