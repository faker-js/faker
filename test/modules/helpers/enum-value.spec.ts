import { expect, it } from 'vitest';
import { fakeHelpersEnumValue } from '../../../src/modules/helpers/enum-value';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHelpersEnumValue, {
  snapshots: (registry) => {
    enum Color {
      Red,
      Green,
      Blue,
    }

    enum HttpStatus {
      Ok = 200,
      BadRequest = 400,
      Unauthorized = 401,
    }

    enum Country {
      BR = 'Brazil',
      USA = 'United States of America',
    }

    enum MixedFoo {
      Foo = 0,
      Bar = 1,

      // oxlint-disable-next-line typescript/no-mixed-enums
      FooName = 'Foo',
      BarName = 'Bar',
    }

    registry
      .capture('with default enum', Color)
      .capture('with enum starting from some index', HttpStatus)
      .capture('with string enum', Country)
      .capture('with mixed enum', MixedFoo);
  },
  seeded: (fakerCore) => {
    enum ColorValueEnum {
      Red,
      Green,
      Blue,
    }

    enum ColorValueWithStartIndexEnum {
      Red = 3,
      Green,
      Blue,
    }

    enum ColorStringEnum {
      Red = 'RED',
      Green = 'GREEN',
      Blue = 'BLUE',
    }

    enum FooMixedEnum {
      Foo = 0,
      Bar = 1,

      // oxlint-disable-next-line typescript/no-mixed-enums
      StrFoo = 'FOO',
      StrBar = 'BAR',
    }

    it('should return a value from a numeric enum', () => {
      const actual = fakeHelpersEnumValue(fakerCore, ColorValueEnum);

      expect([0, 1, 2]).toContain(actual);
    });

    it('should return a value from a numeric enum that first value is not 0', () => {
      const actual = fakeHelpersEnumValue(
        fakerCore,
        ColorValueWithStartIndexEnum
      );

      expect([3, 4, 5]).toContain(actual);
    });

    it('should return a value from a string enum', () => {
      const actual = fakeHelpersEnumValue(fakerCore, ColorStringEnum);

      expect(['RED', 'GREEN', 'BLUE']).toContain(actual);
    });

    it('should return a value from a mixed enum', () => {
      const actual = fakeHelpersEnumValue(fakerCore, FooMixedEnum);

      expect([0, 1, 'FOO', 'BAR']).toContain(actual);
    });
  },
});
