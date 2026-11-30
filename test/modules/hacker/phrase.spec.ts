import { expect, it } from 'vitest';
import { fakeHackerPhrase } from '../../../src/modules/hacker/phrase';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHackerPhrase, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random phrase from array', () => {
      const phrase = fakeHackerPhrase(fakerCore);

      expect(phrase).toBeTypeOf('string');
      expect(phrase.length).toBeGreaterThan(0);
    });
  },
});
