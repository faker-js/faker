import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeCompanyBuzzAdjective } from '../../../src/modules/company/buzz-adjective';
import { testsFor } from '../../support/tests-for';

testsFor(fakeCompanyBuzzAdjective, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from buzz_adjective array', () => {
      const actual = fakeCompanyBuzzAdjective(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.company.buzz_adjective).toContain(actual);
    });
  },
});
