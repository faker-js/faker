import { describe, expectTypeOf, it } from 'vitest';
import { faker } from '../../../src';

describe('shuffle', () => {
  describe('inplace: true', () => {
    it('const generic single element', () => {
      const actual = faker.helpers.shuffle([1], { inplace: true });

      expectTypeOf(actual).toEqualTypeOf<Array<1>>();
    });

    it('const generic multiple elements', () => {
      const actual = faker.helpers.shuffle([1, 'a', false], {
        inplace: true,
      });

      expectTypeOf(actual).toEqualTypeOf<Array<1 | 'a' | false>>();
    });
  });

  describe('inplace: false', () => {
    it('const generic single element', () => {
      const actual = faker.helpers.shuffle([1], { inplace: false });

      expectTypeOf(actual).toEqualTypeOf<Array<1>>();
    });

    it('const generic multiple elements', () => {
      const actual = faker.helpers.shuffle([1, 'a', false], {
        inplace: false,
      });

      expectTypeOf(actual).toEqualTypeOf<Array<1 | 'a' | false>>();
    });
  });
});
