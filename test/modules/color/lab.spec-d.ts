import { describe, expectTypeOf, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { faker } from '../../../src/locale/en';
import type {
  ColorFormat,
  StringColorFormat,
} from '../../../src/modules/color/_types';
import { fakeColorLab } from '../../../src/modules/color/lab';

const fakerCore = createFakerCore();

describe('lab', () => {
  it('returns number[] when format is omitted or decimal', () => {
    expectTypeOf(fakeColorLab(fakerCore)).toEqualTypeOf<number[]>();
    expectTypeOf(fakeColorLab(fakerCore, {})).toEqualTypeOf<number[]>();
    expectTypeOf(fakeColorLab(fakerCore, { format: undefined })).toEqualTypeOf<
      number[]
    >();
    expectTypeOf(fakeColorLab(fakerCore, { format: 'decimal' })).toEqualTypeOf<
      number[]
    >();
    expectTypeOf(faker.color.lab({})).toEqualTypeOf<number[]>();
  });

  it('returns string when format is css or binary', () => {
    expectTypeOf(
      fakeColorLab(fakerCore, { format: 'css' })
    ).toEqualTypeOf<string>();
    expectTypeOf(
      fakeColorLab(fakerCore, { format: 'binary' })
    ).toEqualTypeOf<string>();
    expectTypeOf(faker.color.lab({ format: 'css' })).toEqualTypeOf<string>();
  });

  it('returns string | number[] when format is a union', () => {
    const colorFormat = 'decimal' as ColorFormat;
    const maybeStringFormat = 'css' as StringColorFormat | undefined;

    expectTypeOf(
      fakeColorLab(fakerCore, { format: colorFormat })
    ).toEqualTypeOf<string | number[]>();
    expectTypeOf(
      fakeColorLab(fakerCore, { format: maybeStringFormat })
    ).toEqualTypeOf<string | number[]>();
    expectTypeOf(faker.color.lab({ format: colorFormat })).toEqualTypeOf<
      string | number[]
    >();
  });
});
