import { expect, it } from 'vitest';
import { fakeImageAvatarGitHub } from '../../../src/modules/image/avatar-git-hub';
import { testsFor } from '../../support/tests-for';
import { expectValidUrl } from './_image-test-utils';

testsFor(fakeImageAvatarGitHub, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random avatar url from GitHub', () => {
      const actual = fakeImageAvatarGitHub(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual).toMatch(
        /^https:\/\/avatars\.githubusercontent\.com\/u\/\d+$/
      );
      expectValidUrl(actual);
    });
  },
});
