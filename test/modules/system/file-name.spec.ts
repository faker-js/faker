import { expect, it } from 'vitest';
import { fakeSystemFileName } from '../../../src/modules/system/file-name';
import { testsFor } from '../../support/tests-for';
import { times } from '../../support/times';

testsFor(fakeSystemFileName, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with extensionCount', { extensionCount: 2 })
      .capture('with extensionCount range', {
        extensionCount: { min: 0, max: 2 },
      });
  },
  seeded: (fakerCore) => {
    it('should return filenames without system path separators', () => {
      const fileName = fakeSystemFileName(fakerCore);

      expect(
        fileName.startsWith('/'),
        'generated fileNames should not have path separators'
      ).toBeFalsy();
    });

    it('should return filenames with ext on the end', () => {
      const fileName = fakeSystemFileName(fakerCore);

      expect(
        fileName,
        'generated fileNames should have an extension'
      ).toContain('.');
    });

    it('should return filenames with 1 ext per default', () => {
      const fileName = fakeSystemFileName(fakerCore);
      const parts = fileName.split('.');

      expect(parts).length(2);
    });

    it('should return filenames without an extension when extensionCount is 0', () => {
      const fileName = fakeSystemFileName(fakerCore, {
        extensionCount: 0,
      });

      expect(fileName).not.toContain('.');
    });

    it('should return filenames without an extension when extensionCount is negative', () => {
      const fileName = fakeSystemFileName(fakerCore, {
        extensionCount: -1,
      });

      expect(fileName).not.toContain('.');
    });

    it.each(times(10))(
      'should return filenames with %s extensions',
      (extensionCount) => {
        const fileName = fakeSystemFileName(fakerCore, {
          extensionCount,
        });
        const parts = fileName.split('.');

        expect(parts).length(extensionCount + 1);
      }
    );

    it('should return a random amount of file extensions', () => {
      const actual = fakeSystemFileName(fakerCore, {
        extensionCount: { min: 2, max: 5 },
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');

      const parts = actual.split('.');

      expect(parts.length, actual).toBeGreaterThanOrEqual(3);
      expect(parts.length, actual).toBeLessThanOrEqual(6);
    });
  },
});
