import { isFQDN, isSlug } from 'validator';
import { expect, it } from 'vitest';
import { fakerKO } from '../../../src';
import { fakeInternetDomainWord } from '../../../src/modules/internet/domain-word';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetDomainWord, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a lower-case adjective + noun', () => {
      const domainWord = fakeInternetDomainWord(fakerCore);

      expect(domainWord).toBeTruthy();
      expect(domainWord).toBeTypeOf('string');
      expect(domainWord).toSatisfy(isSlug);
      expect(domainWord).toSatisfy((value: string) =>
        isFQDN(value, { require_tld: false })
      );
    });

    it('should return a lower-case domain in non-ASCII locales', () => {
      const domainWord = fakerKO.internet.domainWord();

      expect(domainWord).toBeTruthy();
      expect(domainWord).toBeTypeOf('string');
      expect(domainWord).toSatisfy(isSlug);
      expect(domainWord).toSatisfy((value: string) =>
        isFQDN(value, { require_tld: false })
      );
    });
  },
});
