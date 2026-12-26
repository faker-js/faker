import { expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import base from '../../../src/locales/base';
import en from '../../../src/locales/en';
import { fakeSystemFileName } from '../../../src/modules/system/file-name';
import { testsFor } from '../../support/tests-for';
import { times } from '../../support/times';

testsFor(fakeSystemFileName, {
  fakerOptions: { locale: [en, base] },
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
      const actual = fakeSystemFileName(fakerCore);

      expect(
        actual,
        'generated fileNames should not have path separators'
      ).not.toContain('/');
    });

    it('should return filenames with ext on the end', () => {
      const actual = fakeSystemFileName(fakerCore);

      expect(actual, 'generated fileNames should have an extension').toContain(
        '.'
      );
    });

    it('should return filenames with 1 ext per default', () => {
      const actual = fakeSystemFileName(fakerCore);
      const parts = actual.split('.');

      expect(parts).toHaveLength(2);
    });

    it('should return filenames without an extension when extensionCount is 0', () => {
      const actual = fakeSystemFileName(fakerCore, {
        extensionCount: 0,
      });

      expect(actual).not.toContain('.');
    });

    it('should return filenames without an extension when extensionCount is negative', () => {
      const actual = fakeSystemFileName(fakerCore, {
        extensionCount: -1,
      });

      expect(actual).not.toContain('.');
    });

    it.each(times(10))(
      'should return filenames with %s extensions',
      (extensionCount) => {
        const actual = fakeSystemFileName(fakerCore, {
          extensionCount,
        });
        const parts = actual.split('.');

        expect(parts).toHaveLength(extensionCount + 1);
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
  manual: () => {
    it.each([
      ['tantôt de façon à ce que', 'tantot_de_facon_a_ce_que'],
      ['食物 在', 'u73mll_h7s'],
      ["L'été-Привет", 'l_ete_privet'],
      ['d’autant que', 'd_autant_que'],
    ])('should convert %j to ASCII', (word, expected) => {
      const fakerCore = createFakerCore({
        locale: { word: { noun: [word] } },
      });

      const actual = fakeSystemFileName(fakerCore, { extensionCount: 0 });

      expect(actual).toMatch(/^\w+$/);
      expect(actual).toContain(expected);
    });
  },
});
