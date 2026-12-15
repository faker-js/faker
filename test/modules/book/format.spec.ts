import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeBookFormat } from '../../../src/modules/book/format';
import { testsFor } from '../../support/tests-for';

testsFor(fakeBookFormat, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a book format', () => {
      const actual = fakeBookFormat(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.book.format).toContain(actual);
    });
  },
});
