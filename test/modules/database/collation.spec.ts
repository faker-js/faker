import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeDatabaseCollation } from '../../../src/modules/database/collation';
import { testsFor } from '../../support/tests-for';

testsFor(fakeDatabaseCollation, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a collation from array', () => {
      const collation = fakeDatabaseCollation(fakerCore);
      expect(collation).toBeTruthy();
      expect(collation).toBeTypeOf('string');
      expect(fakerCore.locale.database.collation).toContain(collation);
    });
  },
});
