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
