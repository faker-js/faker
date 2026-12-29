import { expect, it } from 'vitest';
import base from '../../../src/locales/base';
import en from '../../../src/locales/en';
import { fakeSystemFileType } from '../../../src/modules/system/file-type';
import { testsFor } from '../../support/tests-for';

testsFor(fakeSystemFileType, {
  fakerOptions: { locale: [en, base] },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return file type', () => {
      const actual = fakeSystemFileType(fakerCore);

      expect(actual).toBeTypeOf('string');
    });
  },
});
