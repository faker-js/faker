import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeDatabaseColumn } from '../../../src/modules/database/column';
import { testsFor } from '../../support/tests-for';

testsFor(fakeDatabaseColumn, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a column name from array', () => {
      const actual = fakeDatabaseColumn(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.database.column).toContain(actual);
    });
  },
});
