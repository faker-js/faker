import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeCompanyCatchPhraseAdjective } from '../../../src/modules/company/catch-phrase-adjective';
import { testsFor } from '../../support/tests-for';

testsFor(fakeCompanyCatchPhraseAdjective, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from adjective array', () => {
      const actual = fakeCompanyCatchPhraseAdjective(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.company.adjective).toContain(actual);
    });
  },
});
