import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeMusicGenre } from '../../../src/modules/music/genre';
import { testsFor } from '../../support/tests-for';

testsFor(fakeMusicGenre, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a genre', () => {
      const actual = fakeMusicGenre(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.music.genre).toContain(actual);
    });
  },
});
