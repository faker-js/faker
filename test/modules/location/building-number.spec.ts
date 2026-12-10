import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeLocationBuildingNumber } from '../../../src/modules/location/building-number';
import { testsFor } from '../../support/tests-for';

testsFor(fakeLocationBuildingNumber, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('never starts with a zero', () => {
      const actual = fakeLocationBuildingNumber(fakerCore);

      expect(actual).not.toStartWith('0');
    });
  },
});
