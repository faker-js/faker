import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeLocationDirection } from '../../../src/modules/location/direction';
import { testsFor } from '../../support/tests-for';

testsFor(fakeLocationDirection, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with abbreviated option', { abbreviated: true });
  },
  seeded: (fakerCore) => {
    it('returns abbreviation when abbreviated is true', () => {
      const actual = fakeLocationDirection(fakerCore, { abbreviated: true });

      expect(actual).toBeTypeOf('string');
      expect(actual.length).toBeLessThanOrEqual(2);
    });
  },
});
