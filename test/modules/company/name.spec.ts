import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeCompanyName } from '../../../src/modules/company/name';
import { testsFor } from '../../support/tests-for';

testsFor(fakeCompanyName, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random company name', () => {
      const actual = fakeCompanyName(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
    });
  },
});
