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
      const genre = fakeMusicGenre(fakerCore);

      expect(genre).toBeTruthy();
      expect(genre).toBeTypeOf('string');
      expect(fakerCore.locale.music.genre).toContain(genre);
    });
  },
});
