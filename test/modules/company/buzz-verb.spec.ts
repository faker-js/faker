import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeCompanyBuzzVerb } from '../../../src/modules/company/buzz-verb';
import { testsFor } from '../../support/tests-for';

testsFor(fakeCompanyBuzzVerb, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from buzz_verb array', () => {
      const actual = fakeCompanyBuzzVerb(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.company.buzz_verb).toContain(actual);
    });
  },
});
