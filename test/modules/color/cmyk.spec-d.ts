import { describe, expectTypeOf, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { faker } from '../../../src/locale/en';
import type {
  ColorFormat,
  StringColorFormat,
} from '../../../src/modules/color/_types';
import { fakeColorCmyk } from '../../../src/modules/color/cmyk';

const fakerCore = createFakerCore();

describe('cmyk', () => {
  it('returns number[] when format is omitted or decimal', () => {
    expectTypeOf(fakeColorCmyk(fakerCore)).toEqualTypeOf<number[]>();
    expectTypeOf(fakeColorCmyk(fakerCore, {})).toEqualTypeOf<number[]>();
    expectTypeOf(fakeColorCmyk(fakerCore, { format: undefined })).toEqualTypeOf<
      number[]
    >();
    expectTypeOf(fakeColorCmyk(fakerCore, { format: 'decimal' })).toEqualTypeOf<
      number[]
    >();
    expectTypeOf(faker.color.cmyk({})).toEqualTypeOf<number[]>();
  });

  it('returns string when format is css or binary', () => {
    expectTypeOf(
      fakeColorCmyk(fakerCore, { format: 'css' })
    ).toEqualTypeOf<string>();
    expectTypeOf(
      fakeColorCmyk(fakerCore, { format: 'binary' })
    ).toEqualTypeOf<string>();
    expectTypeOf(faker.color.cmyk({ format: 'css' })).toEqualTypeOf<string>();
  });

  it('returns string | number[] when format is a union', () => {
    const colorFormat = 'decimal' as ColorFormat;
    const maybeStringFormat = 'css' as StringColorFormat | undefined;

    expectTypeOf(
      fakeColorCmyk(fakerCore, { format: colorFormat })
    ).toEqualTypeOf<string | number[]>();
    expectTypeOf(
      fakeColorCmyk(fakerCore, { format: maybeStringFormat })
    ).toEqualTypeOf<string | number[]>();
    expectTypeOf(faker.color.cmyk({ format: colorFormat })).toEqualTypeOf<
      string | number[]
    >();
  });
});
