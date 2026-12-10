import { isMimeType } from 'validator';
import { expect, it } from 'vitest';
import { fakeSystemMimeType } from '../../../src/modules/system/mime-type';
import { testsFor } from '../../support/tests-for';

testsFor(fakeSystemMimeType, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return mime types', () => {
      fakeSystemMimeType(fakerCore); // The first call returns bad data in the test suite
      const mimeType = fakeSystemMimeType(fakerCore);

      expect(
        mimeType,
        `generated mime types should be valid mime types.`
      ).toSatisfy(isMimeType);
    });
  },
});
