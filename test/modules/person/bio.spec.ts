import { expect, it } from 'vitest';
import base from '../../../src/locales/base';
import en from '../../../src/locales/en';
import { fakePersonBio } from '../../../src/modules/person/bio';
import { testsFor } from '../../support/tests-for';

testsFor(fakePersonBio, {
  fakerOptions: { locale: [en, base] },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a valid bio', () => {
      const actual = fakePersonBio(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
    });
  },
});
