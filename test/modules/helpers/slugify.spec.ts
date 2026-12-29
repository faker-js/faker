import { expect, it } from 'vitest';
import { fakeHelpersSlugify } from '../../../src/modules/helpers/slugify';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHelpersSlugify, {
  snapshots: (registry) => {
    registry.capture('noArgs').capture('some string', 'hello world');
  },
  seeded: (fakerCore) => {
    it('removes non-word characters from strings except . and -', () => {
      expect(fakeHelpersSlugify(fakerCore, 'foo bar')).toBe('foo-bar');
      expect(fakeHelpersSlugify(fakerCore, 'Faker is cool')).toBe(
        'Faker-is-cool'
      );
      expect(fakeHelpersSlugify(fakerCore, 'super*star')).toBe('superstar');
      expect(fakeHelpersSlugify(fakerCore, "d'angelo.net")).toBe('dangelo.net');
      expect(fakeHelpersSlugify(fakerCore, 'hello你好')).toBe('hello');
    });

    it('keeps Unicode letters, marks and numbers only when requested', () => {
      const input = 'café 猫 שָׁלוֹם ١٢!';
      expect(fakeHelpersSlugify(fakerCore, input)).toBe('cafe---');
      expect(
        fakeHelpersSlugify(fakerCore, input, { allowUnicode: false })
      ).toBe('cafe---');
      expect(fakeHelpersSlugify(fakerCore, input, { allowUnicode: true })).toBe(
        'cafe-猫-שָׁלוֹם-١٢'
      );
    });

    it.each([
      ['ǿ ǽ ά', 'ø-æ-ά'],
      ['ø\u0301 æ\u0301 α\u0301', 'ø-æ-ά'],
      ['ế ộ й ё', 'e-o-й-ё'],
    ])('removes Latin accents from %s in Unicode mode', (input, expected) => {
      const actual = fakeHelpersSlugify(fakerCore, input, {
        allowUnicode: true,
      });

      expect(actual).toBe(expected);
    });

    it('strips simple diacritics from strings', () => {
      expect(fakeHelpersSlugify(fakerCore, 'Aiden.Harªann')).toBe(
        'Aiden.Haraann'
      );
      expect(fakeHelpersSlugify(fakerCore, 'Adèle.Argüello')).toBe(
        'Adele.Arguello'
      );
    });
  },
});
