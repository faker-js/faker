import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeLocationOrdinalDirection } from '../../../src/modules/location/ordinal-direction';
import { testsFor } from '../../support/tests-for';

testsFor(fakeLocationOrdinalDirection, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with abbreviated option', { abbreviated: true });
  },
  seeded: (fakerCore) => {
    it('returns abbreviation when abbreviated is true', () => {
      const actual = fakeLocationOrdinalDirection(fakerCore, {
        abbreviated: true,
      });

      expect(actual).toBeTypeOf('string');
      expect(actual.length).toBeLessThanOrEqual(2);
    });
  },
});
