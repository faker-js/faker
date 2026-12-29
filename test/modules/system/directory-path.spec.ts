import { expect, it } from 'vitest';
import base from '../../../src/locales/base';
import { fakeSystemDirectoryPath } from '../../../src/modules/system/directory-path';
import { testsFor } from '../../support/tests-for';

testsFor(fakeSystemDirectoryPath, {
  fakerOptions: { locale: base },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return unix fs directory full path', () => {
      const actual = fakeSystemDirectoryPath(fakerCore);

      expect(actual).toStartWith('/');
    });
  },
});
