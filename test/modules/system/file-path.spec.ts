import { expect, it } from 'vitest';
import { fakeSystemFilePath } from '../../../src/modules/system/file-path';
import { testsFor } from '../../support/tests-for';

testsFor(fakeSystemFilePath, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return unix fs file full path', () => {
      const filePath = fakeSystemFilePath(fakerCore);
      const parts = filePath.split('/');

      expect(
        filePath.startsWith('/'),
        'generated filePath should start with /'
      ).toBeTruthy();
      expect(
        parts.at(-1),
        'generated filePath should have a file extension'
      ).toMatch(/^\w+\.\w+$/);
    });
  },
});
