import { expect, it } from 'vitest';
import { FakerError } from '../../../src';
import { fakeNumberBinary } from '../../../src/modules/number/binary';
import { testsFor } from '../../support/tests-for';

function isBinary(str: string): boolean {
  return [...str].every((char) => char === '0' || char === '1');
}

testsFor(fakeNumberBinary, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with value', 1)
      .capture('with options', { min: 0, max: 10 });
  },
  seeded: (fakerCore) => {
    it('generates single binary character when no additional argument was provided', () => {
      const binary = fakeNumberBinary(fakerCore);

      expect(binary).toBeTypeOf('string');
      expect(binary).toSatisfy(isBinary);

      expect(binary).toHaveLength(1);
    });

    it('generates a random binary string with a custom max value', () => {
      const binary = fakeNumberBinary(fakerCore, 5);

      expect(binary).toBeTypeOf('string');
      expect(binary).toSatisfy(isBinary);

      const binaryNum = Number.parseInt(binary, 2);
      expect(binaryNum).toBeLessThanOrEqual(5);
    });

    it('generates a random binary in a specific range', () => {
      const binary = fakeNumberBinary(fakerCore, { min: 15, max: 255 });

      expect(binary).toBeTypeOf('string');
      expect(binary).toSatisfy(isBinary);

      const binaryNum = Number.parseInt(binary, 2);
      expect(binaryNum).toBeLessThanOrEqual(255);
      expect(binaryNum).greaterThanOrEqual(15);
    });

    it('should throw when min > max', () => {
      const min = 10;
      const max = 9;

      expect(() => {
        fakeNumberBinary(fakerCore, { min, max });
      }).toThrow(
        new FakerError(`Max ${max} should be greater than min ${min}.`)
      );
    });

    it('should throw when there is no integer between min and max', () => {
      expect(() => {
        fakeNumberBinary(fakerCore, { min: 2.1, max: 2.9 });
      }).toThrow(
        new FakerError(`No suitable integer value between 2.1 and 2.9 found.`)
      );
    });
  },
});
