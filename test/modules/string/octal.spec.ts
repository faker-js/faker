import { expect, it } from 'vitest';
import { fakeStringOctal } from '../../../src/modules/string/octal';
import { testsFor } from '../../support/tests-for';

testsFor(fakeStringOctal, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with length', { length: 6 })
      .capture('with length range', { length: { min: 10, max: 20 } })
      .capture('with custom prefix', { prefix: 'oct_' })
      .capture('with length and empty prefix', {
        length: 7,
        prefix: '',
      });
  },
  seeded: (fakerCore) => {
    it('generates single octal character when no additional argument was provided', () => {
      const octal = fakeStringOctal(fakerCore);
      expect(octal).toMatch(/^0o[0-7]$/i);
      expect(octal).toHaveLength(3);
    });

    it('generates a random octal string with fixed length and no prefix', () => {
      const octal = fakeStringOctal(fakerCore, {
        length: 5,
        prefix: '',
      });
      expect(octal).toMatch(/^[0-7]*$/i);
      expect(octal).toHaveLength(5);
    });

    it.each([0, -1, -100])(
      'should return the prefix when length is <= 0',
      (length) => {
        const octal = fakeStringOctal(fakerCore, { length });

        expect(octal).toBe('0o');
      }
    );

    it('should return an octal string with a random amount of characters and no prefix', () => {
      const octal = fakeStringOctal(fakerCore, {
        length: { min: 10, max: 20 },
        prefix: '',
      });

      expect(octal).toBeDefined();
      expect(octal).toBeTypeOf('string');

      expect(octal.length).toBeGreaterThanOrEqual(10);
      expect(octal.length).toBeLessThanOrEqual(20);
    });
  },
});
