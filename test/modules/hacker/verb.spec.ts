import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeHackerVerb } from '../../../src/modules/hacker/verb';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHackerVerb, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random verb from array', () => {
      const actual = fakeHackerVerb(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual.length).toBeGreaterThan(0);
      expect(fakerCore.locale.hacker.verb).toContain(actual);
    });
  },
});
