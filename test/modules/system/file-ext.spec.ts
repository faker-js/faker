import { expect, it } from 'vitest';
import { FakerError } from '../../../src/errors/faker-error';
import base from '../../../src/locales/base';
import { fakeSystemFileExt } from '../../../src/modules/system/file-ext';
import { testsFor } from '../../support/tests-for';

testsFor(fakeSystemFileExt, {
  fakerOptions: { locale: base },
  snapshots: (registry) => {
    registry.capture('noArgs').capture('with mimeType', 'application/json');
  },
  seeded: (fakerCore) => {
    it('should return file ext', () => {
      const actual = fakeSystemFileExt(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual).not.toBe('');
    });

    it('should return file ext based on mimeType', () => {
      const actual = fakeSystemFileExt(fakerCore, 'text/plain');
      const extensions = [
        'txt',
        'text',
        'conf',
        'def',
        'list',
        'log',
        'in',
        'ini',
      ];

      expect(
        extensions,
        `generated common file ext should be one of [${extensions.join(
          ','
        )}]. Got "${actual}".`
      ).toContain(actual);
    });

    it('should throw for unsupported mimeType', () => {
      expect(() =>
        fakeSystemFileExt(fakerCore, 'application/not-real')
      ).toThrow(
        new FakerError('MIME type application/not-real is not supported.')
      );
    });
  },
});
