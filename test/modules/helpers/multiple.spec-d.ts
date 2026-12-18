import { describe, expectTypeOf, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { fakeHelpersMultiple } from '../../../src/modules/helpers/multiple';

const fakerCore = createFakerCore();

describe('multiple', () => {
  it('generic single element', () => {
    const actual = fakeHelpersMultiple(fakerCore, () => 1);

    expectTypeOf(actual).toEqualTypeOf<number[]>();
  });

  it('generic multiple elements', () => {
    const actual = fakeHelpersMultiple(fakerCore, () => 1, { count: 3 });

    expectTypeOf(actual).toEqualTypeOf<number[]>();
  });

  it('const generic single element', () => {
    const actual = fakeHelpersMultiple(fakerCore, () => 1 as const);

    expectTypeOf(actual).toEqualTypeOf<Array<1>>();
  });

  it('const generic multiple elements', () => {
    const actual = fakeHelpersMultiple(fakerCore, () => 1 as const, {
      count: 3,
    });

    expectTypeOf(actual).toEqualTypeOf<Array<1>>();
  });
});
