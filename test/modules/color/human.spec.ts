import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeColorHuman } from '../../../src/modules/color/human';
import { testsFor } from '../../support/tests-for';

testsFor(fakeColorHuman, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random human readable color from human color array', () => {
      const actual = fakeColorHuman(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.color.human).toContain(actual);
    });
  },
});
