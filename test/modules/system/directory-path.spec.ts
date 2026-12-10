import { expect, it } from 'vitest';
import { fakeSystemDirectoryPath } from '../../../src/modules/system/directory-path';
import { testsFor } from '../../support/tests-for';

testsFor(fakeSystemDirectoryPath, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return unix fs directory full path', () => {
      const directoryPath = fakeSystemDirectoryPath(fakerCore);

      expect(
        directoryPath.startsWith('/'),
        'generated directoryPath should start with /'
      ).toBeTruthy();
    });
  },
});
