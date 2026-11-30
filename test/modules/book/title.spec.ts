import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeBookTitle } from '../../../src/modules/book/title';
import { testsFor } from '../../support/tests-for';

testsFor(fakeBookTitle, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a title', () => {
      const title = fakeBookTitle(fakerCore);

      expect(title).toBeTruthy();
      expect(title).toBeTypeOf('string');
      expect(fakerCore.locale.book.title).toContain(title);
    });
  },
});
