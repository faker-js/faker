import { it } from 'vitest';
import { fakeImageAvatar } from '../../../src/modules/image/avatar';
import { testsFor } from '../../support/tests-for';
import { expectValidUrl } from './_image-test-utils';

testsFor(fakeImageAvatar, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random avatar url', () => {
      const actual = fakeImageAvatar(fakerCore);

      expectValidUrl(actual);
    });
  },
});
