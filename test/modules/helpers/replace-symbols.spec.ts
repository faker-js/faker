import { describe, expect, it } from 'vitest';
import { fakeHelpersReplaceSymbols } from '../../../src/modules/helpers/replace-symbols';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHelpersReplaceSymbols, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('only symbols', '#?*#?*')
      .capture('some string', '^1234567890ß´°!"§$%&/()=?`+#*,..-;:_');
  },
  seeded: (fakerCore) => {
    it('returns empty string with no arguments', () => {
      expect(fakeHelpersReplaceSymbols(fakerCore)).toBe('');
    });

    describe("when '*' passed", () => {
      it('replaces it with alphanumeric', () => {
        const num = fakeHelpersReplaceSymbols(fakerCore, '*AB');
        expect(num).toMatch(/\wAB/);
      });
    });
  },
});
