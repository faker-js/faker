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
      const actual = fakeBookAuthor(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.book.author).toContain(actual);
    });
  },
});
