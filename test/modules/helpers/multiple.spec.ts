import { expect, it, vi } from 'vitest';
import { faker } from '../../../src';
import type { FakerCore } from '../../../src';
import { fakeAnimalType } from '../../../src/modules/animal/type';
import { fakeHelpersMultiple } from '../../../src/modules/helpers/multiple';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHelpersMultiple, {
  snapshots: (registry) => {
    registry
      .capture('with only method', () => faker.number.int())
      .capture('with SMF method', fakeAnimalType)
      .capture('with method and count', () => faker.number.int(), {
        count: 5,
      })
      .capture('with method and count range', () => faker.number.int(), {
        count: { min: 1, max: 10 },
      })
      .capture('with method using index', (_, i) => i * 3);
  },
  seeded: (fakerCore) => {
    it('should generate values from the function with a default length of 3', () => {
      const result = fakeHelpersMultiple(fakerCore, () =>
        faker.person.firstName()
      );
      expect(result).toBeTypeOf('object');
      expect(Array.isArray(result)).toBe(true);
      expect(result).toHaveLength(3);
    });

    it('should generate the given amount of values from the function', () => {
      const result = fakeHelpersMultiple(
        fakerCore,
        () => faker.person.firstName(),
        {
          count: 5,
        }
      );
      expect(result).toBeTypeOf('object');
      expect(Array.isArray(result)).toBe(true);
      expect(result).toHaveLength(5);
    });

    it('should generate a ranged number of values from the function', () => {
      const result = fakeHelpersMultiple(
        fakerCore,
        () => faker.person.firstName(),
        {
          count: { min: 1, max: 10 },
        }
      );
      expect(result).toBeTypeOf('object');
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThanOrEqual(1);
      expect(result.length).toBeLessThanOrEqual(10);
    });

    it('should pass a FakerCore to the callback', () => {
      const { fakerCore } = faker;
      const generator =
        vi.fn<(fakerCore: FakerCore, index: number) => unknown>();
      const result = fakeHelpersMultiple(fakerCore, generator, {
        count: 3,
      });
      expect(result).toBeTypeOf('object');
      expect(Array.isArray(result)).toBe(true);
      expect(result).toHaveLength(3);
      expect(generator).toHaveBeenCalledTimes(3);
      expect(generator).toHaveBeenCalledWith(fakerCore, 0);
      expect(generator).toHaveBeenCalledWith(fakerCore, 1);
      expect(generator).toHaveBeenCalledWith(fakerCore, 2);
    });

    it('should generate values using index of created value', () => {
      const result = fakeHelpersMultiple(fakerCore, (_, i) => i * 2, {
        count: 3,
      });
      expect(result).toBeTypeOf('object');
      expect(Array.isArray(result)).toBe(true);
      expect(result).toHaveLength(3);
      expect(result).toStrictEqual([0, 2, 4]);
    });
  },
});
