import { isMimeType } from 'validator';
import { expect, it } from 'vitest';
import base from '../../../src/locales/base';
import { fakeSystemMimeType } from '../../../src/modules/system/mime-type';
import { testsFor } from '../../support/tests-for';

testsFor(fakeSystemMimeType, {
  fakerOptions: { locale: base },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return mime types', () => {
      const actual = fakeSystemMimeType(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isMimeType);
    });
  },
});
