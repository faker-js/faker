import { expectTypeOf } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { fakeHelpersMaybe } from '../../../src/modules/helpers/maybe';

const fakerCore = createFakerCore();

describe('maybe', () => {
  it('generic single element', () => {
    const actual = fakeHelpersMaybe(fakerCore, () => 1);

    expectTypeOf(actual).toEqualTypeOf<number | undefined>();
  });

  it('const generic single element', () => {
    const actual = fakeHelpersMaybe(fakerCore, () => 1 as const);

    expectTypeOf(actual).toEqualTypeOf<1 | undefined>();
  });
});
