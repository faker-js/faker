import { describe, expect, it } from 'vitest';
import { fakeHelpersArrayElements } from '../../../src/modules/helpers/array-elements';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHelpersArrayElements, {
  snapshots: (registry) => {
    registry
      .capture('with array', [...'Hello World!'])
      .capture('with array and count', [...'Hello World!'], 3)
      .capture('with array and count range', [...'Hello World!'], {
        min: 1,
        max: 5,
      });
  },
  seeded: (fakerCore) => {
    it('should return a subset with random elements in the array', () => {
      const testArray = ['hello', 'to', 'you', 'my', 'friend'];
      const actual = fakeHelpersArrayElements(fakerCore, testArray);

      // Check length
      expect(actual.length).toBeGreaterThanOrEqual(1);
      expect(actual.length).toBeLessThanOrEqual(testArray.length);

      // Check elements
      for (const element of actual) {
        expect(testArray).toContain(element);
      }

      // Check uniqueness
      expect(actual).not.toContainDuplicates();
    });

    it('should return a subset of fixed length with random elements in the array', () => {
      const testArray = ['hello', 'to', 'you', 'my', 'friend'];
      const actual = fakeHelpersArrayElements(fakerCore, testArray, 3);

      // Check length
      expect(actual).toHaveLength(3);

      // Check elements
      for (const element of actual) {
        expect(testArray).toContain(element);
      }

      // Check uniqueness
      expect(actual).toHaveLength(new Set(actual).size);
    });

    it('should return a subset with random elements in the array for a length range', () => {
      const testArray = ['hello', 'to', 'you', 'my', 'friend'];
      const actual = fakeHelpersArrayElements(fakerCore, testArray, {
        min: 2,
        max: 4,
      });

      // Check length
      expect(actual.length).toBeGreaterThanOrEqual(2);
      expect(actual.length).toBeLessThanOrEqual(4);

      // Check elements
      for (const element of actual) {
        expect(testArray).toContain(element);
      }

      // Check uniqueness
      expect(actual).not.toContainDuplicates();
    });

    it('should return an array with all elements when count > array length', () => {
      const testArray = ['hello', 'to', 'you', 'my', 'friend'];
      const actual = fakeHelpersArrayElements(fakerCore, testArray, 6);

      // Check length
      expect(actual).toHaveLength(5);

      // Check elements
      for (const element of actual) {
        expect(testArray).toContain(element);
      }
    });

    it('should return an empty array when array length > 0 and count = 0', () => {
      const testArray = ['hello', 'to', 'you', 'my', 'friend'];
      const actual = fakeHelpersArrayElements(fakerCore, testArray, 0);

      expect(actual).toHaveLength(0);
    });

    it('should return an empty array when receiving an empty array', () => {
      const actual = fakeHelpersArrayElements(fakerCore, []);

      expect(actual).toHaveLength(0);
    });

    it('should return an empty array when receiving an empty array and count > 0', () => {
      const actual = fakeHelpersArrayElements(fakerCore, [], 3);

      expect(actual).toHaveLength(0);
    });

    it('should return the only element in the array when there is only 1', () => {
      const testArray = ['hello'];
      const actual = fakeHelpersArrayElements(fakerCore, testArray);

      expect(actual).toEqual(testArray);
    });

    it('should read only the selected element when picking one', () => {
      let reads = 0;
      const input = ['a', 'b', 'c'];
      for (const index of input.keys()) {
        Object.defineProperty(input, index, {
          get() {
            reads++;
            return 'item';
          },
        });
      }
      expect(fakeHelpersArrayElements(fakerCore, input, 1)).toEqual(['item']);
      expect(reads).toBe(1);
    });

    it('should return each element with a somewhat equal distribution with 2 elements', () => {
      const input = Array.from({ length: 2 }, (_, i) => i);
      const occurrences = Array.from({ length: 2 }, () => 0);

      for (let i = 0; i < 1000; i++) {
        const [actual] = fakeHelpersArrayElements(fakerCore, input, 1);
        occurrences[actual]++;
      }

      for (const occurrence of occurrences) {
        expect(occurrence).toBeGreaterThanOrEqual(400);
        expect(occurrence).toBeLessThanOrEqual(600);
      }
    });

    it.each([10, 100, 1000])(
      'should return each element with a somewhat equal distribution with %s elements',
      (length) => {
        const input = Array.from({ length }, (_, i) => i % 10);
        const occurrences = Array.from({ length: 10 }, () => 0);

        for (let i = 0; i < 1000; i++) {
          const [actual] = fakeHelpersArrayElements(fakerCore, input, 1);
          occurrences[actual]++;
        }

        for (const occurrence of occurrences) {
          expect(occurrence).toBeGreaterThanOrEqual(50);
          expect(occurrence).toBeLessThanOrEqual(150);
        }
      }
    );

    describe('should not throw on an array with nullish elements', () => {
      it.each(['', 0, undefined, null, false])('%s', (nullishValue) => {
        expect(() =>
          fakeHelpersArrayElements(
            fakerCore,
            [nullishValue, nullishValue, nullishValue],
            2
          )
        ).not.toThrow();
      });
    });
  },
});
