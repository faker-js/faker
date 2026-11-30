import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeInternetDomainSuffix } from '../../../src/modules/internet/domain-suffix';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetDomainSuffix, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random domainSuffix', () => {
      const actual = fakeInternetDomainSuffix(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.internet.domain_suffix).toContain(actual);
    });
  },
});
