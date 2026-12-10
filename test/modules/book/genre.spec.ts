import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeBookGenre } from '../../../src/modules/book/genre';
import { testsFor } from '../../support/tests-for';

testsFor(fakeBookGenre, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a genre', () => {
      const actual = fakeBookGenre(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.book.genre).toContain(actual);
    });
  },
});
