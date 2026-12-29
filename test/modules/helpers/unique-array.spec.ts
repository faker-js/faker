import { expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import en from '../../../src/locales/en';
import { fakeHelpersArrayElement } from '../../../src/modules/helpers/array-element';
import { fakeHelpersUniqueArray } from '../../../src/modules/helpers/unique-array';
import { fakeLoremWord } from '../../../src/modules/lorem/word';
import { fakeNumberInt } from '../../../src/modules/number/int';
import { fakeStringSample } from '../../../src/modules/string/sample';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHelpersUniqueArray, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('with array', [...'Hello World!'], 3)
      .capture('with generator function', fakeStringSample, 3);
  },
  seeded: (fakerCore) => {
    it('custom array returns unique array', () => {
      const input = ['a', 'a', 'a', 'a,', 'a', 'a', 'a', 'a', 'b'];
      const length = 2;
      const actual = fakeHelpersUniqueArray(fakerCore, input, length);

      expect(actual).not.toContainDuplicates();
      expect(actual).toHaveLength(length);
    });

    it('definition array returns unique array', () => {
      const length = fakeNumberInt(fakerCore, { min: 1, max: 6 });
      const actual = fakeHelpersUniqueArray(
        fakerCore,
        fakerCore.locale.hacker.noun,
        length
      );

      expect(actual).not.toContainDuplicates();
      expect(actual).toHaveLength(length);
    });

    it('function returns unique array (independent function)', () => {
      const length = fakeNumberInt(fakerCore, { min: 1, max: 6 });
      const actual = fakeHelpersUniqueArray(
        fakerCore,
        () => fakeLoremWord(fakerCore),
        length
      );

      expect(actual).not.toContainDuplicates();
      expect(actual).toHaveLength(length);
    });

    it('function returns unique array (SMF)', () => {
      const length = fakeNumberInt(fakerCore, { min: 1, max: 6 });
      const actual = fakeHelpersUniqueArray(fakerCore, fakeLoremWord, length);

      expect(actual).not.toContainDuplicates();
      expect(actual).toHaveLength(length);
    });

    it('empty array returns empty array', () => {
      const length = fakeNumberInt(fakerCore, { min: 1, max: 6 });
      const actual = fakeHelpersUniqueArray(fakerCore, [], length);

      expect(actual).toHaveLength(0);
    });

    it('length longer than source returns max length', () => {
      const input = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];
      const length = input.length + 1;
      const actual = fakeHelpersUniqueArray(fakerCore, input, length);

      expect(actual).not.toContainDuplicates();
      expect(actual).toHaveLength(input.length);
    });

    it('function with length longer than possible values returns', () => {
      const fn = () => fakeHelpersArrayElement(fakerCore, ['a', 'b']);
      const actual = fakeHelpersUniqueArray(fakerCore, fn, 3);

      expect(actual).not.toContainDuplicates();
      expect(actual).toHaveLength(2);
    });

    it('works as expected when seeded', () => {
      const input = ['a', 'a', 'a', 'a', 'a', 'f', 'g', 'h', 'i', 'j'];
      const fakerCore = createFakerCore({ seed: 100 });
      const actual = fakeHelpersUniqueArray(fakerCore, input, 5);

      expect(actual).toStrictEqual(['j', 'a', 'g', 'i', 'f']);
    });
  },
});
