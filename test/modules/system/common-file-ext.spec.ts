import { expect, it } from 'vitest';
import base from '../../../src/locales/base';
import { fakeSystemCommonFileExt } from '../../../src/modules/system/common-file-ext';
import { testsFor } from '../../support/tests-for';

testsFor(fakeSystemCommonFileExt, {
  fakerOptions: { locale: base },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return common file types', () => {
      const actual = fakeSystemCommonFileExt(fakerCore);

      const extensions = [
        'gif',
        'htm',
        'html',
        'jpe',
        'jpeg',
        'jpg',
        'm1v',
        'm2a',
        'm2v',
        'm3a',
        'mp2',
        'mp2a',
        'mp3',
        'mp4',
        'mp4v',
        'mpe',
        'mpeg',
        'mpg',
        'mpg4',
        'mpga',
        'pdf',
        'png',
        'shtml',
        'wav',
      ];

      expect(
        extensions,
        `generated common file ext should be one of [${extensions.join(
          ', '
        )}]. Got "${actual}".`
      ).toContain(actual);
    });
  },
});
