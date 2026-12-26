import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeHackerIngverb } from '../../../src/modules/hacker/ingverb';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHackerIngverb, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random ingverb from array', () => {
      const actual = fakeHackerIngverb(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual.length).toBeGreaterThan(0);
      expect(fakerCore.locale.hacker.ingverb).toContain(actual);
    });
  },
});
