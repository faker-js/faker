import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeMusicAlbum } from '../../../src/modules/music/album';
import { testsFor } from '../../support/tests-for';

testsFor(fakeMusicAlbum, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return an album name', () => {
      const album = fakeMusicAlbum(fakerCore);

      expect(album).toBeTruthy();
      expect(album).toBeTypeOf('string');
      expect(fakerCore.locale.music.album).toContain(album);
    });
  },
});
