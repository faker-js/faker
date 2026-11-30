import { expect, it } from 'vitest';
import { faker } from '../../../src';
import en from '../../../src/locales/en';
import { fakeHelpersArrayElement } from '../../../src/modules/helpers/array-element';
import { fakeHelpersUniqueArray } from '../../../src/modules/helpers/unique-array';
import { fakeLoremWord } from '../../../src/modules/lorem/word';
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
      const unique = fakeHelpersUniqueArray(fakerCore, input, length);
      expect(unique).not.toContainDuplicates();
      expect(unique).toHaveLength(length);
    });

    it('definition array returns unique array', () => {
      const length = faker.number.int({ min: 1, max: 6 });
      const unique = fakeHelpersUniqueArray(
        fakerCore,
        fakerCore.locale.hacker.noun,
        length
      );
      expect(unique).not.toContainDuplicates();
      expect(unique).toHaveLength(length);
    });

    it('function returns unique array (independent function)', () => {
      const length = faker.number.int({ min: 1, max: 6 });
      const unique = fakeHelpersUniqueArray(
        fakerCore,
        () => faker.lorem.word(),
        length
      );
      expect(unique).not.toContainDuplicates();
      expect(unique).toHaveLength(length);
    });

    it('function returns unique array (SMF)', () => {
      const length = faker.number.int({ min: 1, max: 6 });
      const unique = fakeHelpersUniqueArray(fakerCore, fakeLoremWord, length);
      expect(unique).not.toContainDuplicates();
      expect(unique).toHaveLength(length);
    });

    it('empty array returns empty array', () => {
      const length = faker.number.int({ min: 1, max: 6 });
      const unique = fakeHelpersUniqueArray(fakerCore, [], length);
      expect(unique).toHaveLength(0);
    });

    it('length longer than source returns max length', () => {
      const input = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j'];
      const length = input.length + 1;
      const unique = fakeHelpersUniqueArray(fakerCore, input, length);
      expect(unique).not.toContainDuplicates();
      expect(unique).toHaveLength(input.length);
    });

    it('function with length longer than possible values returns', () => {
      const fn = () => fakeHelpersArrayElement(fakerCore, ['a', 'b']);
      const length = 3;
      const unique = fakeHelpersUniqueArray(fakerCore, fn, length);
      expect(unique).not.toContainDuplicates();
      expect(unique).toHaveLength(2);
    });

    it('works as expected when seeded', () => {
      const input = ['a', 'a', 'a', 'a', 'a', 'f', 'g', 'h', 'i', 'j'];
      faker.seed(100);
      const unique = fakeHelpersUniqueArray(fakerCore, input, 5);
      expect(unique).toStrictEqual(['j', 'a', 'g', 'i', 'f']);
    });
  },
});
