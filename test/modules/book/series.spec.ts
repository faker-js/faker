import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeBookSeries } from '../../../src/modules/book/series';
import { testsFor } from '../../support/tests-for';

testsFor(fakeBookSeries, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a series', () => {
      const series = fakeBookSeries(fakerCore);

      expect(series).toBeTruthy();
      expect(series).toBeTypeOf('string');
      expect(fakerCore.locale.book.series).toContain(series);
    });
  },
});
