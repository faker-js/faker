import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeLocationStreet } from '../../../src/modules/location/street';
import { testsFor } from '../../support/tests-for';

testsFor(fakeLocationStreet, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('returns a random street', () => {
      const actual = fakeLocationStreet(fakerCore);

      expect(actual).toBeTypeOf('string');
    });
  },
});
