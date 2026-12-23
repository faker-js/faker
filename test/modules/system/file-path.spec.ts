import { expect, it } from 'vitest';
import base from '../../../src/locales/base';
import en from '../../../src/locales/en';
import { fakeSystemFilePath } from '../../../src/modules/system/file-path';
import { testsFor } from '../../support/tests-for';

testsFor(fakeSystemFilePath, {
  fakerOptions: { locale: [en, base] },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return unix fs file full path', () => {
      const actual = fakeSystemFilePath(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual).toStartWith('/');

      const parts = actual.split('/');

      expect(
        parts.at(-1),
        'generated filePath should have a file extension'
      ).toMatch(/^\w+\.\w+$/);
    });
  },
});
