import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeHackerNoun } from '../../../src/modules/hacker/noun';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHackerNoun, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random noun from array', () => {
      const actual = fakeHackerNoun(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual.length).toBeGreaterThan(0);
      expect(fakerCore.locale.hacker.noun).toContain(actual);
    });
  },
});
