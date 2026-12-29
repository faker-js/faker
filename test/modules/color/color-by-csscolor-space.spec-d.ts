import { describe, expectTypeOf, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { faker } from '../../../src/locale/en';
import type {
  ColorFormat,
  StringColorFormat,
} from '../../../src/modules/color/_types';
import { fakeColorColorByCSSColorSpace } from '../../../src/modules/color/color-by-csscolor-space';

const fakerCore = createFakerCore();

describe('colorByCSSColorSpace', () => {
  it('returns number[] when format is omitted or decimal', () => {
    expectTypeOf(fakeColorColorByCSSColorSpace(fakerCore)).toEqualTypeOf<
      number[]
    >();
    expectTypeOf(fakeColorColorByCSSColorSpace(fakerCore, {})).toEqualTypeOf<
      number[]
    >();
    expectTypeOf(
      fakeColorColorByCSSColorSpace(fakerCore, { space: 'display-p3' })
    ).toEqualTypeOf<number[]>();
    expectTypeOf(
      fakeColorColorByCSSColorSpace(fakerCore, { format: undefined })
    ).toEqualTypeOf<number[]>();
    expectTypeOf(
      fakeColorColorByCSSColorSpace(fakerCore, { format: 'decimal' })
    ).toEqualTypeOf<number[]>();
    expectTypeOf(
      fakeColorColorByCSSColorSpace(fakerCore, {
        format: 'decimal',
        space: 'display-p3',
      })
    ).toEqualTypeOf<number[]>();
    expectTypeOf(
      faker.color.colorByCSSColorSpace({ space: 'display-p3' })
    ).toEqualTypeOf<number[]>();
  });

  it('returns string when format is css or binary', () => {
    expectTypeOf(
      fakeColorColorByCSSColorSpace(fakerCore, { format: 'css' })
    ).toEqualTypeOf<string>();
    expectTypeOf(
      fakeColorColorByCSSColorSpace(fakerCore, {
        format: 'css',
        space: 'display-p3',
      })
    ).toEqualTypeOf<string>();
    expectTypeOf(
      fakeColorColorByCSSColorSpace(fakerCore, { format: 'binary' })
    ).toEqualTypeOf<string>();
    expectTypeOf(
      faker.color.colorByCSSColorSpace({ format: 'css', space: 'display-p3' })
    ).toEqualTypeOf<string>();
  });

  it('returns string | number[] when format is a union', () => {
    const colorFormat = 'decimal' as ColorFormat;
    const maybeStringFormat = 'css' as StringColorFormat | undefined;

    expectTypeOf(
      fakeColorColorByCSSColorSpace(fakerCore, { format: colorFormat })
    ).toEqualTypeOf<string | number[]>();
    expectTypeOf(
      fakeColorColorByCSSColorSpace(fakerCore, { format: maybeStringFormat })
    ).toEqualTypeOf<string | number[]>();
    expectTypeOf(
      faker.color.colorByCSSColorSpace({ format: colorFormat })
    ).toEqualTypeOf<string | number[]>();
  });
});
