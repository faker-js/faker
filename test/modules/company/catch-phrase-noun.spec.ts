import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeCompanyCatchPhraseNoun } from '../../../src/modules/company/catch-phrase-noun';
import { testsFor } from '../../support/tests-for';

testsFor(fakeCompanyCatchPhraseNoun, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from noun array', () => {
      const actual = fakeCompanyCatchPhraseNoun(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.company.noun).toContain(actual);
    });
  },
});
