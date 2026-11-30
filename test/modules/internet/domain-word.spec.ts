import { isFQDN, isSlug } from 'validator';
import { expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import en from '../../../src/locales/en';
import ko from '../../../src/locales/ko';
import { fakeInternetDomainWord } from '../../../src/modules/internet/domain-word';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetDomainWord, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a lower-case adjective + noun', () => {
      const actual = fakeInternetDomainWord(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isSlug);
      expect(actual).toSatisfy((value: string) =>
        isFQDN(value, { require_tld: false })
      );
    });
  },
  manual: () => {
    it('should return a lower-case domain in non-ASCII locales', () => {
      const fakerCore = createFakerCore({ locale: ko });
      const actual = fakeInternetDomainWord(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isSlug);
      expect(actual).toSatisfy((value: string) =>
        isFQDN(value, { require_tld: false })
      );
    });
  },
});
