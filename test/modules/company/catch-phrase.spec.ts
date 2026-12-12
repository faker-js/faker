import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeCompanyCatchPhrase } from '../../../src/modules/company/catch-phrase';
import { testsFor } from '../../support/tests-for';

testsFor(fakeCompanyCatchPhrase, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return phrase comprising of a catch phrase adjective, descriptor, and noun', () => {
      const actual = fakeCompanyCatchPhrase(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');

      const parts = actual.split(' ');

      expect(parts.length).toBeGreaterThanOrEqual(3);
    });
  },
});
