import { expect, it } from 'vitest';
import { fakeStringBinary } from '../../../src/modules/string/binary';
import { testsFor } from '../../support/tests-for';

testsFor(fakeStringBinary, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with length', { length: 6 })
      .capture('with length range', { length: { min: 10, max: 20 } })
      .capture('with custom prefix', { prefix: 'bin_' })
      .capture('with length and empty prefix', {
        length: 7,
        prefix: '',
      });
  },
  seeded: (fakerCore) => {
    it('generates a single binary character when no additional argument was provided', () => {
      const binary = fakeStringBinary(fakerCore);
      expect(binary).toMatch(/^0b[01]$/i);
      expect(binary).toHaveLength(3);
    });

    it('generates a random binary string with fixed length and no prefix', () => {
      const binary = fakeStringBinary(fakerCore, {
        length: 5,
        prefix: '',
      });
      expect(binary).toMatch(/^[01]*$/i);
      expect(binary).toHaveLength(5);
    });

    it.each([0, -1, -100])(
      'should return the prefix when length is <= 0',
      (length) => {
        const binary = fakeStringBinary(fakerCore, { length });

        expect(binary).toBe('0b');
      }
    );

    it('should return a binary string with a random amount of characters and no prefix', () => {
      const binary = fakeStringBinary(fakerCore, {
        length: { min: 10, max: 20 },
        prefix: '',
      });

      expect(binary).toBeDefined();
      expect(binary).toBeTypeOf('string');

      expect(binary.length).toBeGreaterThanOrEqual(10);
      expect(binary.length).toBeLessThanOrEqual(20);
    });
  },
});
