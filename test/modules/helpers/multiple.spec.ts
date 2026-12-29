import { expect, it, vi } from 'vitest';
import type { FakerCore } from '../../../src/core';
import en from '../../../src/locales/en';
import { fakeAnimalType } from '../../../src/modules/animal/type';
import { fakeHelpersMultiple } from '../../../src/modules/helpers/multiple';
import { fakeNumberInt } from '../../../src/modules/number/int';
import { fakePersonFirstName } from '../../../src/modules/person/first-name';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHelpersMultiple, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('with only method', (fakerCore) => fakeNumberInt(fakerCore))
      .capture('with SMF method', fakeAnimalType)
      .capture(
        'with method and count',
        (fakerCore) => fakeNumberInt(fakerCore),
        {
          count: 5,
        }
      )
      .capture(
        'with method and count range',
        (fakerCore) => fakeNumberInt(fakerCore),
        {
          count: { min: 1, max: 10 },
        }
      )
      .capture('with method using index', (_, i) => i * 3);
  },
  seeded: (fakerCore) => {
    it('should generate values from the function with a default length of 3', () => {
      const actual = fakeHelpersMultiple(fakerCore, () =>
        fakePersonFirstName(fakerCore)
      );

      expect(actual).toBeTypeOf('object');
      expect(Array.isArray(actual)).toBe(true);
      expect(actual).toHaveLength(3);
    });

    it('should generate the given amount of values from the function', () => {
      const actual = fakeHelpersMultiple(
        fakerCore,
        (fakerCore) => fakePersonFirstName(fakerCore),
        {
          count: 5,
        }
      );

      expect(actual).toBeTypeOf('object');
      expect(Array.isArray(actual)).toBe(true);
      expect(actual).toHaveLength(5);
    });

    it('should generate a ranged number of values from the function', () => {
      const actual = fakeHelpersMultiple(
        fakerCore,
        (fakerCore) => fakePersonFirstName(fakerCore),
        {
          count: { min: 1, max: 10 },
        }
      );

      expect(actual).toBeTypeOf('object');
      expect(Array.isArray(actual)).toBe(true);
      expect(actual.length).toBeGreaterThanOrEqual(1);
      expect(actual.length).toBeLessThanOrEqual(10);
    });

    it('should pass a FakerCore to the callback', () => {
      const generator =
        vi.fn<(fakerCore: FakerCore, index: number) => unknown>();
      const actual = fakeHelpersMultiple(fakerCore, generator, {
        count: 3,
      });

      expect(actual).toBeTypeOf('object');
      expect(Array.isArray(actual)).toBe(true);
      expect(actual).toHaveLength(3);
      expect(generator).toHaveBeenCalledTimes(3);
      expect(generator).toHaveBeenCalledWith(fakerCore, 0);
      expect(generator).toHaveBeenCalledWith(fakerCore, 1);
      expect(generator).toHaveBeenCalledWith(fakerCore, 2);
    });

    it('should generate values using index of created value', () => {
      const actual = fakeHelpersMultiple(fakerCore, (_, i) => i * 2, {
        count: 3,
      });

      expect(actual).toBeTypeOf('object');
      expect(Array.isArray(actual)).toBe(true);
      expect(actual).toHaveLength(3);
      expect(actual).toStrictEqual([0, 2, 4]);
    });
  },
});
