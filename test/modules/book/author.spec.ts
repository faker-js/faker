import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeBookAuthor } from '../../../src/modules/book/author';
import { testsFor } from '../../support/tests-for';

testsFor(fakeBookAuthor, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return an author name', () => {
      const author = fakeBookAuthor(fakerCore);

      expect(author).toBeTruthy();
      expect(author).toBeTypeOf('string');
      expect(fakerCore.locale.book.author).toContain(author);
    });
  },
});
