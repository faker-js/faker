import { isFQDN, isSlug } from 'validator';
import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeInternetDomainName } from '../../../src/modules/internet/domain-name';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetDomainName, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a domainWord plus a random suffix', () => {
      const actual = fakeInternetDomainName(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isFQDN);

      const [prefix, suffix] = actual.split('.', 2);

      expect(prefix).toSatisfy(isSlug);
      expect(fakerCore.locale.internet.domain_suffix).toContain(suffix);
    });
  },
});
