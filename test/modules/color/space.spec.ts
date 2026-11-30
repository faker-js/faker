import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeColorSpace } from '../../../src/modules/color/space';
import { testsFor } from '../../support/tests-for';

testsFor(fakeColorSpace, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random color space from color space array', () => {
      const space = fakeColorSpace(fakerCore);
      expect(fakerCore.locale.color.space).toContain(space);
    });
  },
});
