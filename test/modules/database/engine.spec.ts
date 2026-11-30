import { expect, it } from 'vitest';
import base from '../../../src/locales/base';
import { fakeDatabaseEngine } from '../../../src/modules/database/engine';
import { testsFor } from '../../support/tests-for';

testsFor(fakeDatabaseEngine, {
  fakerOptions: { locale: base },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return an engine from array', () => {
      const actual = fakeDatabaseEngine(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.database.engine).toContain(actual);
    });
  },
});
