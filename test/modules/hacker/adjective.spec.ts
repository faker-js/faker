import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeHackerAdjective } from '../../../src/modules/hacker/adjective';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHackerAdjective, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random adjective from array', () => {
      const adjective = fakeHackerAdjective(fakerCore);

      expect(adjective).toBeTypeOf('string');
      expect(adjective.length).toBeGreaterThan(0);
      expect(fakerCore.locale.hacker.adjective).toContain(adjective);
    });
  },
});
