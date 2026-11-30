import { describe, expect, it } from 'vitest';
import { FakerError } from '../../../src/errors/faker-error';
import { fakeHelpersArrayElement } from '../../../src/modules/helpers/array-element';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHelpersArrayElement, {
  snapshots: (registry) => {
    registry.capture('with array', [...'Hello World!']);
  },
  seeded: (fakerCore) => {
    it('should return a random element in the array', () => {
      const testArray = ['hello', 'to', 'you', 'my', 'friend'];
      const actual = fakeHelpersArrayElement(fakerCore, testArray);

      expect(testArray).toContain(actual);
    });

    it('should return a random element in the array when there is only 1', () => {
      const testArray = ['hello'];
      const actual = fakeHelpersArrayElement(fakerCore, testArray);

      expect(actual).toBe('hello');
    });

    it('should throw on an empty array', () => {
      expect(() => fakeHelpersArrayElement(fakerCore, [])).toThrow(
        new FakerError('Cannot get value from empty dataset.')
      );
    });

    describe('should not throw on an array with nullish elements', () => {
      it.each(['', 0, undefined, null, false])('%s', (nullishValue) => {
        expect(() =>
          fakeHelpersArrayElement(fakerCore, [nullishValue])
        ).not.toThrow();
      });
    });
  },
});
