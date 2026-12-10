import { describe, expectTypeOf, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { fakeHelpersObjectKey } from '../../../src/modules/helpers/object-key';

const fakerCore = createFakerCore();

describe('objectKey', () => {
  it('const generic single element', () => {
    const actual = fakeHelpersObjectKey(fakerCore, { a: 1 });

    expectTypeOf(actual).toEqualTypeOf<'a'>();
  });

  it('const generic multiple elements', () => {
    const actual = fakeHelpersObjectKey(fakerCore, { a: 1, b: 'a', c: false });

    expectTypeOf(actual).toEqualTypeOf<'a' | 'b' | 'c'>();
  });
});
