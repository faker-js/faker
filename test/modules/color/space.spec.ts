import { expect, it } from 'vitest';
import base from '../../../src/locales/base';
import { fakeColorSpace } from '../../../src/modules/color/space';
import { testsFor } from '../../support/tests-for';

testsFor(fakeColorSpace, {
  fakerOptions: { locale: base },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random color space from color space array', () => {
      const actual = fakeColorSpace(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.color.space).toContain(actual);
    });
  },
});
