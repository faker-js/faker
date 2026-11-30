import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeCompanyBuzzNoun } from '../../../src/modules/company/buzz-noun';
import { testsFor } from '../../support/tests-for';

testsFor(fakeCompanyBuzzNoun, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from buzz_noun array', () => {
      const actual = fakeCompanyBuzzNoun(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.company.buzz_noun).toContain(actual);
    });
  },
});
