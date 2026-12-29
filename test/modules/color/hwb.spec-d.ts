import { describe, expectTypeOf, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { faker } from '../../../src/locale/en';
import type {
  ColorFormat,
  StringColorFormat,
} from '../../../src/modules/color/_types';
import { fakeColorHwb } from '../../../src/modules/color/hwb';

const fakerCore = createFakerCore();

describe('hwb', () => {
  it('returns number[] when format is omitted or decimal', () => {
    expectTypeOf(fakeColorHwb(fakerCore)).toEqualTypeOf<number[]>();
    expectTypeOf(fakeColorHwb(fakerCore, {})).toEqualTypeOf<number[]>();
    expectTypeOf(fakeColorHwb(fakerCore, { format: undefined })).toEqualTypeOf<
      number[]
    >();
    expectTypeOf(fakeColorHwb(fakerCore, { format: 'decimal' })).toEqualTypeOf<
      number[]
    >();
    expectTypeOf(faker.color.hwb({})).toEqualTypeOf<number[]>();
  });

  it('returns string when format is css or binary', () => {
    expectTypeOf(
      fakeColorHwb(fakerCore, { format: 'css' })
    ).toEqualTypeOf<string>();
    expectTypeOf(
      fakeColorHwb(fakerCore, { format: 'binary' })
    ).toEqualTypeOf<string>();
    expectTypeOf(faker.color.hwb({ format: 'css' })).toEqualTypeOf<string>();
  });

  it('returns string | number[] when format is a union', () => {
    const colorFormat = 'decimal' as ColorFormat;
    const maybeStringFormat = 'css' as StringColorFormat | undefined;

    expectTypeOf(
      fakeColorHwb(fakerCore, { format: colorFormat })
    ).toEqualTypeOf<string | number[]>();
    expectTypeOf(
      fakeColorHwb(fakerCore, { format: maybeStringFormat })
    ).toEqualTypeOf<string | number[]>();
    expectTypeOf(faker.color.hwb({ format: colorFormat })).toEqualTypeOf<
      string | number[]
    >();
  });
});
