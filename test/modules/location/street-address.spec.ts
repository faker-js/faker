import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeLocationStreetAddress } from '../../../src/modules/location/street-address';
import { testsFor } from '../../support/tests-for';

testsFor(fakeLocationStreetAddress, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with boolean', false)
      .capture('with useFullAddress options', { useFullAddress: true });
  },
  seeded: (fakerCore) => {
    it('returns a random street address', () => {
      const actual = fakeLocationStreetAddress(fakerCore);

      expect(actual).toBeTypeOf('string');
    });
  },
});
