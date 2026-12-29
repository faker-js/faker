import { expect, it } from 'vitest';
import { fakeFinancePin } from '../../../src/modules/finance/pin';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFinancePin, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with length', 10)
      .capture('with length option', { length: 10 });
  },
  seeded: (fakerCore) => {
    it('should return a string', () => {
      const actual = fakeFinancePin(fakerCore);

      expect(actual).toBeTypeOf('string');
    });

    it('should contain only digits', () => {
      const actual = fakeFinancePin(fakerCore);

      expect(actual).toMatch(/^[0-9]+$/);
    });

    it('should default to a length of 4', () => {
      const actual = fakeFinancePin(fakerCore);

      expect(actual).toHaveLength(4);
    });

    it('should return a pin with the specified length', () => {
      const actual = fakeFinancePin(fakerCore, 5);

      expect(actual).toHaveLength(5);
    });

    it('should throw an error when length is less than 1', () => {
      expect(() => fakeFinancePin(fakerCore, -5)).toThrow(
        /^minimum length is 1$/
      );
    });
  },
});
