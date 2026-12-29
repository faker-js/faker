import { expect, it } from 'vitest';
import { fakeHelpersShuffle } from '../../../src/modules/helpers/shuffle';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHelpersShuffle, {
  snapshots: (registry) => {
    registry
      .capture('with array', [...'Hello World!'])
      /* TODO @ST-DDT 2026-11-30: The result keeps on changing, due to the test shuffling
      .capture('with array and inplace true', [...'Hello World!'], {
        inplace: true,
      })
      */
      .capture('with array and inplace false', [...'Hello World!'], {
        inplace: false,
      });
  },
  seeded: (fakerCore) => {
    it('the output is the same length as the input', () => {
      const actual = fakeHelpersShuffle(fakerCore, ['a', 'b']);

      expect(actual).toHaveLength(2);
    });

    it('empty array returns empty array', () => {
      const actual = fakeHelpersShuffle(fakerCore, []);

      expect(actual).toHaveLength(0);
    });

    it('mutates the input array in place', () => {
      const input = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];
      const actual = fakeHelpersShuffle(fakerCore, input, { inplace: true });

      expect(actual).toStrictEqual(input);
    });

    it('does not mutate the input array by default', () => {
      const input = Object.freeze([
        'a',
        'b',
        'c',
        'd',
        'e',
        'f',
        'g',
        'h',
        'i',
        'j',
      ]);

      expect(() => fakeHelpersShuffle(fakerCore, input)).not.toThrow();
    });

    it('does not mutate the input array when inplace is false', () => {
      const input = Object.freeze([
        'a',
        'b',
        'c',
        'd',
        'e',
        'f',
        'g',
        'h',
        'i',
        'j',
      ]);

      expect(() =>
        fakeHelpersShuffle(fakerCore, input, { inplace: false })
      ).not.toThrow();
    });

    it('throws an error when the input array is readonly and inplace is true', () => {
      const input = Object.freeze([
        'a',
        'b',
        'c',
        'd',
        'e',
        'f',
        'g',
        'h',
        'i',
        'j',
      ]);

      expect(() =>
        // @ts-expect-error: we want to test that it throws
        fakeHelpersShuffle(fakerCore, input, { inplace: true })
      ).toThrow();
    });
  },
});
