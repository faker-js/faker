import { expect, it } from 'vitest';
import { fakeHelpersShuffle } from '../../../src/modules/helpers/shuffle';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHelpersShuffle, {
  snapshots: (registry) => {
    registry
      .capture('with array', [...'Hello World!'])
      .capture('with array and inplace true', [...'Hello World!'], {
        inplace: true,
      })
      .capture('with array and inplace false', [...'Hello World!'], {
        inplace: false,
      });
  },
  seeded: (fakerCore) => {
    it('the output is the same length as the input', () => {
      const shuffled = fakeHelpersShuffle(fakerCore, ['a', 'b']);

      expect(shuffled).toHaveLength(2);
    });

    it('empty array returns empty array', () => {
      const shuffled = fakeHelpersShuffle(fakerCore, []);
      expect(shuffled).toHaveLength(0);
    });

    it('mutates the input array in place', () => {
      const input = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];
      const shuffled = fakeHelpersShuffle(fakerCore, input, { inplace: true });
      expect(shuffled).toStrictEqual(input);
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
