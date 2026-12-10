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
      const actual = fakeBookTitle(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.book.title).toContain(actual);
    });
  },
});
