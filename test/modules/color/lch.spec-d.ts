import { describe, expectTypeOf, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import type {
  ColorFormat,
  StringColorFormat,
} from '../../../src/modules/color/_types';
import { fakeColorLch } from '../../../src/modules/color/lch';

const fakerCore = createFakerCore();

describe('lch', () => {
  it('returns number[] when format is omitted or decimal', () => {
    expectTypeOf(fakeColorLch(fakerCore)).toEqualTypeOf<number[]>();
    expectTypeOf(fakeColorLch(fakerCore, {})).toEqualTypeOf<number[]>();
    expectTypeOf(fakeColorLch(fakerCore, { format: undefined })).toEqualTypeOf<
      number[]
    >();
    expectTypeOf(fakeColorLch(fakerCore, { format: 'decimal' })).toEqualTypeOf<
      number[]
    >();
  });

  it('returns string when format is css or binary', () => {
    expectTypeOf(
      fakeColorLch(fakerCore, { format: 'css' })
    ).toEqualTypeOf<string>();
    expectTypeOf(
      fakeColorLch(fakerCore, { format: 'binary' })
    ).toEqualTypeOf<string>();
  });

  it('returns string | number[] when format is a union', () => {
    const colorFormat = 'decimal' as ColorFormat;
    const maybeStringFormat = 'css' as StringColorFormat | undefined;

    expectTypeOf(
      fakeColorLch(fakerCore, { format: colorFormat })
    ).toEqualTypeOf<string | number[]>();
    expectTypeOf(
      fakeColorLch(fakerCore, { format: maybeStringFormat })
    ).toEqualTypeOf<string | number[]>();
  });
});
