import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeCompanyCatchPhraseDescriptor } from '../../../src/modules/company/catch-phrase-descriptor';
import { testsFor } from '../../support/tests-for';

testsFor(fakeCompanyCatchPhraseDescriptor, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from descriptor array', () => {
      const actual = fakeCompanyCatchPhraseDescriptor(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.company.descriptor).toContain(actual);
    });
  },
});
