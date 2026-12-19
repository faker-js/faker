import { describe, expectTypeOf, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { fakeHelpersObjectValue } from '../../../src/modules/helpers/object-value';

const fakerCore = createFakerCore();

describe('objectValue', () => {
  it('const generic single element', () => {
    const actual = fakeHelpersObjectValue(fakerCore, { a: 1 });

    expectTypeOf(actual).toEqualTypeOf<1>();
  });

  it('const generic multiple elements', () => {
    const actual = fakeHelpersObjectValue(fakerCore, {
      a: 1,
      b: 'a',
      c: false,
    });

    expectTypeOf(actual).toEqualTypeOf<1 | 'a' | false>();
  });
});
