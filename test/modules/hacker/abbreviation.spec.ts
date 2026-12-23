import { expect, it } from 'vitest';
import base from '../../../src/locales/base';
import { fakeHackerAbbreviation } from '../../../src/modules/hacker/abbreviation';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHackerAbbreviation, {
  fakerOptions: { locale: base },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random abbreviation from array', () => {
      const actual = fakeHackerAbbreviation(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual.length).toBeGreaterThan(0);
      expect(fakerCore.locale.hacker.abbreviation).toContain(actual);
    });
  },
});
