import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeCompanyBuzzPhrase } from '../../../src/modules/company/buzz-phrase';
import { testsFor } from '../../support/tests-for';

testsFor(fakeCompanyBuzzPhrase, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return phrase comprising of a buzz, adjective, and noun', () => {
      const actual = fakeCompanyBuzzPhrase(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');

      const parts = actual.split(' ');

      expect(parts.length).toBeGreaterThanOrEqual(3);
    });
  },
});
