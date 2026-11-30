import { expect, it } from 'vitest';
import base from '../../../src/locales/base';
import { fakeDatabaseType } from '../../../src/modules/database/type';
import { testsFor } from '../../support/tests-for';

testsFor(fakeDatabaseType, {
  fakerOptions: { locale: base },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a column type from array', () => {
      const actual = fakeDatabaseType(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.database.type).toContain(actual);
    });
  },
});
