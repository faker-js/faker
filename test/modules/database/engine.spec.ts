import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeDatabaseEngine } from '../../../src/modules/database/engine';
import { testsFor } from '../../support/tests-for';

testsFor(fakeDatabaseEngine, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return an engine from array', () => {
      const engine = fakeDatabaseEngine(fakerCore);
      expect(engine).toBeTruthy();
      expect(engine).toBeTypeOf('string');
      expect(fakerCore.locale.database.engine).toContain(engine);
    });
  },
});
