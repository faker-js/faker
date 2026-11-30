import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeBookPublisher } from '../../../src/modules/book/publisher';
import { testsFor } from '../../support/tests-for';

testsFor(fakeBookPublisher, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a publisher', () => {
      const publisher = fakeBookPublisher(fakerCore);

      expect(publisher).toBeTruthy();
      expect(publisher).toBeTypeOf('string');
      expect(fakerCore.locale.book.publisher).toContain(publisher);
    });
  },
});
