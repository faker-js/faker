import { expect, it } from 'vitest';
import base from '../../../src/locales/base';
import en from '../../../src/locales/en';
import { fakeHackerPhrase } from '../../../src/modules/hacker/phrase';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHackerPhrase, {
  fakerOptions: { locale: [en, base] },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random phrase from array', () => {
      const actual = fakeHackerPhrase(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual.length).toBeGreaterThan(0);
    });
  },
});
