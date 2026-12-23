import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeLocationPostalAddress } from '../../../src/modules/location/postal-address';
import { testsFor } from '../../support/tests-for';

testsFor(fakeLocationPostalAddress, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('returns a random multi-line postal address', () => {
      const actual = fakeLocationPostalAddress(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual).toContain('\n');
    });
  },
});
