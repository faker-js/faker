import { expect, it } from 'vitest';
import { fakeLocationLongitude } from '../../../src/modules/location/longitude';
import { testsFor } from '../../support/tests-for';
import { precision } from './_precision';

testsFor(fakeLocationLongitude, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with max option', { max: 10 })
      .capture('with min option', { min: -10 })
      .capture('with precision option', { precision: 10 })
      .capture('with max and min option', { max: 10, min: -10 })
      .capture('with max, min and precision option', {
        max: 10,
        min: -10,
        precision: 10,
      });
  },
  seeded: (fakerCore) => {
    it('returns a number', () => {
      const actual = fakeLocationLongitude(fakerCore);

      expect(actual).toBeTypeOf('number');
    });

    it('returns random longitude', () => {
      const actual = fakeLocationLongitude(fakerCore);

      expect(actual).toBeGreaterThanOrEqual(-180);
      expect(actual).toBeLessThanOrEqual(180);
    });

    it('returns random longitude with min and max and default precision', () => {
      const actual = fakeLocationLongitude(fakerCore, {
        max: 100,
        min: -30,
      });

      expect(
        precision(actual),
        'The precision of longitude should be 4 digits'
      ).lessThanOrEqual(4);

      expect(actual).toBeGreaterThanOrEqual(-30);
      expect(actual).toBeLessThanOrEqual(100);
    });

    it('returns random longitude with custom precision', () => {
      const actual = fakeLocationLongitude(fakerCore, { precision: 7 });

      expect(
        precision(actual),
        'The precision of longitude should be 7 digits'
      ).lessThanOrEqual(7);

      expect(actual).toBeGreaterThanOrEqual(-180);
      expect(actual).toBeLessThanOrEqual(180);
    });
  },
});
