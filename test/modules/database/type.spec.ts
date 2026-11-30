import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeDatabaseType } from '../../../src/modules/database/type';
import { testsFor } from '../../support/tests-for';

testsFor(fakeDatabaseType, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a column type from array', () => {
      const type = fakeDatabaseType(fakerCore);
      expect(type).toBeTruthy();
      expect(type).toBeTypeOf('string');
      expect(fakerCore.locale.database.type).toContain(type);
    });
  },
});
