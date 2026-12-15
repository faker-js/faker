import { expect, it } from 'vitest';
import base from '../../../src/locales/base';
import { fakeDatabaseCollation } from '../../../src/modules/database/collation';
import { testsFor } from '../../support/tests-for';

testsFor(fakeDatabaseCollation, {
  fakerOptions: { locale: base },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a collation from array', () => {
      const actual = fakeDatabaseCollation(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.database.collation).toContain(actual);
    });
  },
});
