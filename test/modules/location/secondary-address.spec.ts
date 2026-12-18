import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeLocationSecondaryAddress } from '../../../src/modules/location/secondary-address';
import { testsFor } from '../../support/tests-for';

testsFor(fakeLocationSecondaryAddress, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('returns a random secondary address', () => {
      const actual = fakeLocationSecondaryAddress(fakerCore);

      expect(actual).toBeTypeOf('string');
    });
  },
});
