import { describe, expectTypeOf, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { fakeHelpersArrayElements } from '../../../src/modules/helpers/array-elements';

const fakerCore = createFakerCore();
describe('arrayElements', () => {
  it('const generic single element', () => {
    const actual = fakeHelpersArrayElements(fakerCore, [1], 1);

    expectTypeOf(actual).toEqualTypeOf<Array<1>>();
  });

  it('const generic multiple elements', () => {
    const actual = fakeHelpersArrayElements(fakerCore, [1, 'a', false], 3);

    expectTypeOf(actual).toEqualTypeOf<Array<1 | 'a' | false>>();
  });
});
