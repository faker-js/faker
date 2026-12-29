import { describe, expectTypeOf, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { faker } from '../../../src/locale/en';
import type {
  ColorFormat,
  StringColorFormat,
} from '../../../src/modules/color/_types';
import { fakeColorHsl } from '../../../src/modules/color/hsl';

const fakerCore = createFakerCore();

describe('hsl', () => {
  it('returns number[] when format is omitted or decimal', () => {
    expectTypeOf(fakeColorHsl(fakerCore)).toEqualTypeOf<number[]>();
    expectTypeOf(fakeColorHsl(fakerCore, {})).toEqualTypeOf<number[]>();
    expectTypeOf(fakeColorHsl(fakerCore, { includeAlpha: true })).toEqualTypeOf<
      number[]
    >();
    expectTypeOf(fakeColorHsl(fakerCore, { format: undefined })).toEqualTypeOf<
      number[]
    >();
    expectTypeOf(fakeColorHsl(fakerCore, { format: 'decimal' })).toEqualTypeOf<
      number[]
    >();
    expectTypeOf(
      fakeColorHsl(fakerCore, { format: 'decimal', includeAlpha: true })
    ).toEqualTypeOf<number[]>();
    expectTypeOf(faker.color.hsl({ includeAlpha: true })).toEqualTypeOf<
      number[]
    >();
  });

  it('returns string when format is css or binary', () => {
    expectTypeOf(
      fakeColorHsl(fakerCore, { format: 'css' })
    ).toEqualTypeOf<string>();
    expectTypeOf(
      fakeColorHsl(fakerCore, { format: 'css', includeAlpha: true })
    ).toEqualTypeOf<string>();
    expectTypeOf(
      fakeColorHsl(fakerCore, { format: 'binary' })
    ).toEqualTypeOf<string>();
    expectTypeOf(
      fakeColorHsl(fakerCore, { format: 'binary', includeAlpha: true })
    ).toEqualTypeOf<string>();
    expectTypeOf(
      faker.color.hsl({ format: 'css', includeAlpha: true })
    ).toEqualTypeOf<string>();
  });

  it('returns string | number[] when format is a union', () => {
    const colorFormat = 'decimal' as ColorFormat;
    const maybeStringFormat = 'css' as StringColorFormat | undefined;

    expectTypeOf(
      fakeColorHsl(fakerCore, { format: colorFormat })
    ).toEqualTypeOf<string | number[]>();
    expectTypeOf(
      fakeColorHsl(fakerCore, { format: maybeStringFormat })
    ).toEqualTypeOf<string | number[]>();
    expectTypeOf(faker.color.hsl({ format: colorFormat })).toEqualTypeOf<
      string | number[]
    >();
  });
});
