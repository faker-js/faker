import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeMusicSongName } from '../../../src/modules/music/song-name';
import { testsFor } from '../../support/tests-for';

testsFor(fakeMusicSongName, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('returns a random song name', () => {
      const actual = fakeMusicSongName(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.music.song_name).toContain(actual);
    });
  },
});
