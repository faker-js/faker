import { isOctal } from 'validator';
import { expect, it } from 'vitest';
import { FakerError } from '../../../src';
import { fakeNumberOctal } from '../../../src/modules/number/octal';
import { testsFor } from '../../support/tests-for';

testsFor(fakeNumberOctal, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with value', 1)
      .capture('with options', { min: 0, max: 10 });
  },
  seeded: (fakerCore) => {
    it('generates single octal character when no additional argument was provided', () => {
      const octal = fakeNumberOctal(fakerCore);

      expect(octal).toBeTypeOf('string');
      expect(octal).toSatisfy(isOctal);

      expect(octal).toHaveLength(1);
    });

    it('generates a random octal string with a custom max value', () => {
      const octal = fakeNumberOctal(fakerCore, 5);

      expect(octal).toBeTypeOf('string');
      expect(octal).toSatisfy(isOctal);

      const octalNum = Number.parseInt(octal, 8);
      expect(octalNum).toBeLessThanOrEqual(5);
    });

    it('generates a random octal in a specific range', () => {
      const octal = fakeNumberOctal(fakerCore, { min: 15, max: 255 });

      expect(octal).toBeTypeOf('string');
      expect(octal).toSatisfy(isOctal);

      const octalNum = Number.parseInt(octal, 8);
      expect(octalNum).toBeLessThanOrEqual(255);
      expect(octalNum).greaterThanOrEqual(15);
    });

    it('should throw when min > max', () => {
      const min = 10;
      const max = 9;

      expect(() => {
        fakeNumberOctal(fakerCore, { min, max });
      }).toThrow(
        new FakerError(`Max ${max} should be greater than min ${min}.`)
      );
    });

    it('should throw when there is no integer between min and max', () => {
      expect(() => {
        fakeNumberOctal(fakerCore, { min: 2.1, max: 2.9 });
      }).toThrow(
        new FakerError(`No suitable integer value between 2.1 and 2.9 found.`)
      );
    });
  },
});
