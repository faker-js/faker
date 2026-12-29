import { describe, expectTypeOf, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { fakeHelpersUniqueArray } from '../../../src/modules/helpers/unique-array';

const fakerCore = createFakerCore();

describe('uniqueArray', () => {
  it('const generic single element', () => {
    const actual = fakeHelpersUniqueArray(fakerCore, [1], 1);

    expectTypeOf(actual).toEqualTypeOf<Array<1>>();
  });

  it('const generic multiple elements', () => {
    const actual = fakeHelpersUniqueArray(fakerCore, [1, 'a', false], 3);

    expectTypeOf(actual).toEqualTypeOf<Array<1 | 'a' | false>>();
  });
});
