import { describe, expectTypeOf, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { fakeHelpersObjectEntry } from '../../../src/modules/helpers/object-entry';

const fakerCore = createFakerCore();

describe('objectEntry', () => {
  it('const generic single element', () => {
    const actual = fakeHelpersObjectEntry(fakerCore, { a: 1 });

    expectTypeOf(actual).toEqualTypeOf<['a', 1]>();
  });

  it('const generic multiple elements', () => {
    // TODO @ST-DDT 2024-02-25: Check whether we can infer the return type any better
    const actual = fakeHelpersObjectEntry(fakerCore, {
      a: 1,
      b: 'a',
      c: false,
    });

    expectTypeOf(actual).toEqualTypeOf<['a' | 'b' | 'c', false | 1 | 'a']>();
  });
});
