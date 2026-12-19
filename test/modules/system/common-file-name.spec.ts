import { expect, it } from 'vitest';
import base from '../../../src/locales/base';
import en from '../../../src/locales/en';
import { fakeSystemCommonFileName } from '../../../src/modules/system/common-file-name';
import { testsFor } from '../../support/tests-for';

testsFor(fakeSystemCommonFileName, {
  fakerOptions: { locale: [en, base] },
  snapshots: (registry) => {
    registry.capture('noArgs').capture('with extension', 'ext');
  },
  seeded: (fakerCore) => {
    it('should return common file name without system path separators', () => {
      const actual = fakeSystemCommonFileName(fakerCore);

      expect(
        actual,
        'generated common file name should not have path separators'
      ).not.toContain('/');
    });

    it('should return common file name with ext on the end', () => {
      const actual = fakeSystemCommonFileName(fakerCore);

      expect(
        actual,
        'generated common file name should have a extension'
      ).toContain('.');
    });

    it('should return common file name with given ext', () => {
      const actual = fakeSystemCommonFileName(fakerCore, 'txt');

      expect(
        actual,
        'generated common file name should not have path separators'
      ).not.toContain('/');
      expect(
        actual,
        'generated common file name should have given ext'
      ).toContain('txt');
    });
  },
});
