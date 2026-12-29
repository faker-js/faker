import { describe, expectTypeOf, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { faker } from '../../../src/locale/en';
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
    expectTypeOf(faker.color.lch({})).toEqualTypeOf<number[]>();
  });

  it('returns string when format is css or binary', () => {
    expectTypeOf(
      fakeColorLch(fakerCore, { format: 'css' })
    ).toEqualTypeOf<string>();
    expectTypeOf(
      fakeColorLch(fakerCore, { format: 'binary' })
    ).toEqualTypeOf<string>();
    expectTypeOf(faker.color.lch({ format: 'css' })).toEqualTypeOf<string>();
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
    expectTypeOf(faker.color.lch({ format: colorFormat })).toEqualTypeOf<
      string | number[]
    >();
  });
});
