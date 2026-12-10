import { expect, it } from 'vitest';
import { fakeSystemCommonFileType } from '../../../src/modules/system/common-file-type';
import { testsFor } from '../../support/tests-for';

testsFor(fakeSystemCommonFileType, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return common file types', () => {
      const fileType = fakeSystemCommonFileType(fakerCore);
      const fileTypes = ['application', 'audio', 'image', 'text', 'video'];

      expect(
        fileTypes,
        `generated common file type should contain one of [${fileTypes.join(
          ','
        )}]. Got "${fileType}".`
      ).toContain(fileType);
    });
  },
});
