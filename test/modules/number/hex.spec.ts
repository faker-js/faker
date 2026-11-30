import { isHexadecimal } from 'validator';
import { expect, it } from 'vitest';
import { FakerError } from '../../../src';
import { fakeNumberHex } from '../../../src/modules/number/hex';
import { testsFor } from '../../support/tests-for';

testsFor(fakeNumberHex, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with value', 1)
      .capture('with options', { min: 0, max: 10 });
  },
  seeded: (fakerCore) => {
    it('generates single hex character when no additional argument was provided', () => {
      const hex = fakeNumberHex(fakerCore);

      expect(hex).toBeTypeOf('string');
      expect(hex).toSatisfy(isHexadecimal);

      expect(hex).toHaveLength(1);
    });

    it('generates a random hex string', () => {
      const hex = fakeNumberHex(fakerCore, 5);

      expect(hex).toBeTypeOf('string');
      expect(hex).toSatisfy(isHexadecimal);
    });

    it('generates a random hex in a specific range', () => {
      const hex = fakeNumberHex(fakerCore, { min: 15, max: 255 });

      expect(hex).toBeTypeOf('string');
      expect(hex).toSatisfy(isHexadecimal);

      const hexNum = Number.parseInt(hex, 16);
      expect(hexNum).toBeLessThanOrEqual(255);
      expect(hexNum).greaterThanOrEqual(15);
    });

    it('should throw when min > max', () => {
      const min = 10;
      const max = 9;

      expect(() => {
        fakeNumberHex(fakerCore, { min, max });
      }).toThrow(
        new FakerError(`Max ${max} should be greater than min ${min}.`)
      );
    });

    it('should throw when there is no integer between min and max', () => {
      expect(() => {
        fakeNumberHex(fakerCore, { min: 2.1, max: 2.9 });
      }).toThrow(
        new FakerError(`No suitable integer value between 2.1 and 2.9 found.`)
      );
    });
  },
});
