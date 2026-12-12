import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeLocationCardinalDirection } from '../../../src/modules/location/cardinal-direction';
import { testsFor } from '../../support/tests-for';

testsFor(fakeLocationCardinalDirection, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with abbreviated option', { abbreviated: true });
  },
  seeded: (fakerCore) => {
    it('returns abbreviation when abbreviated is true', () => {
      const actual = fakeLocationCardinalDirection(fakerCore, {
        abbreviated: true,
      });

      expect(actual).toBeTypeOf('string');
      expect(actual.length).toBeLessThanOrEqual(2);
    });
  },
});
