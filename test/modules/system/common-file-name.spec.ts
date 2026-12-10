import { expect, it } from 'vitest';
import { fakeSystemCommonFileName } from '../../../src/modules/system/common-file-name';
import { testsFor } from '../../support/tests-for';

testsFor(fakeSystemCommonFileName, {
  snapshots: (registry) => {
    registry.capture('noArgs').capture('with extension', 'ext');
  },
  seeded: (fakerCore) => {
    it('should return common file name without system path separators', () => {
      const commonFileName = fakeSystemCommonFileName(fakerCore);

      expect(
        commonFileName,
        'generated common file name should not have path separators'
      ).not.toContain('/');
    });

    it('should return common file name with ext on the end', () => {
      const fileName = fakeSystemCommonFileName(fakerCore);

      expect(
        fileName,
        'generated common file name should have a extension'
      ).toContain('.');
    });

    it('should return common file name with given ext', () => {
      const fileName = fakeSystemCommonFileName(fakerCore, 'txt');

      expect(
        fileName,
        'generated common file name should not have path separators'
      ).not.toContain('/');
      expect(
        fileName,
        'generated common file name should have given ext'
      ).toContain('txt');
    });
  },
});
