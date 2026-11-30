import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeMusicArtist } from '../../../src/modules/music/artist';
import { testsFor } from '../../support/tests-for';

testsFor(fakeMusicArtist, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return an artist', () => {
      const artist = fakeMusicArtist(fakerCore);

      expect(artist).toBeTruthy();
      expect(artist).toBeTypeOf('string');
      expect(fakerCore.locale.music.artist).toContain(artist);
    });
  },
});
