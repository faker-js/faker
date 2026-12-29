import { expect, it } from 'vitest';
import { fakeStringHexadecimal } from '../../../src/modules/string/hexadecimal';
import { testsFor } from '../../support/tests-for';

testsFor(fakeStringHexadecimal, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with length', { length: 6 })
      .capture('with length range', { length: { min: 10, max: 20 } })
      .capture('with casing = lower', { casing: 'lower' })
      .capture('with casing = upper', { casing: 'upper' })
      .capture('with casing = mixed', { casing: 'mixed' })
      .capture('with custom prefix', { prefix: 'hex_' })
      .capture('with length, casing and empty prefix', {
        length: 7,
        casing: 'lower',
        prefix: '',
      });
  },
  seeded: (fakerCore) => {
    it('generates single hex character when no additional argument was provided', () => {
      const actual = fakeStringHexadecimal(fakerCore);

      expect(actual).toMatch(/^0x[0-9a-f]*$/i);
      expect(actual).toHaveLength(3);
    });

    it('generates a random hex string', () => {
      const actual = fakeStringHexadecimal(fakerCore, {
        length: 5,
        prefix: '',
      });

      expect(actual).toMatch(/^[0-9a-f]*$/i);
      expect(actual).toHaveLength(5);
    });

    it.each([0, -1, -100])(
      'should return the prefix when length is <= 0',
      (length) => {
        const actual = fakeStringHexadecimal(fakerCore, { length });

        expect(actual).toBe('0x');
      }
    );

    it('should return a random amount of characters', () => {
      const actual = fakeStringHexadecimal(fakerCore, {
        length: { min: 10, max: 20 },
        prefix: '',
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');

      expect(actual.length).toBeGreaterThanOrEqual(10);
      expect(actual.length).toBeLessThanOrEqual(20);
    });
  },
});
