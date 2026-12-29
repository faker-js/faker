import { describe, expectTypeOf, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { fakeHelpersArrayElement } from '../../../src/modules/helpers/array-element';

const fakerCore = createFakerCore();

describe('arrayElement', () => {
  it('const generic single element', () => {
    const actual = fakeHelpersArrayElement(fakerCore, [1]);

    expectTypeOf(actual).toEqualTypeOf<1>();
  });

  it('const generic multiple elements', () => {
    const actual = fakeHelpersArrayElement(fakerCore, [1, 'a', false]);

    expectTypeOf(actual).toEqualTypeOf<1 | 'a' | false>();
  });
});
