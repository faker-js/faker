import { expect, it } from 'vitest';
import { fakeLocationLatitude } from '../../../src/modules/location/latitude';
import { testsFor } from '../../support/tests-for';
import { precision } from './_precision';

testsFor(fakeLocationLatitude, {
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
      const actual = fakeLocationLatitude(fakerCore);

      expect(actual).toBeTypeOf('number');
    });

    it('returns random latitude', () => {
      const actual = fakeLocationLatitude(fakerCore);

      expect(actual).toBeGreaterThanOrEqual(-90.0);
      expect(actual).toBeLessThanOrEqual(90.0);
    });

    it('returns latitude with min and max and default precision', () => {
      const actual = fakeLocationLatitude(fakerCore, { max: 5, min: -5 });

      expect(
        precision(actual),
        'The precision of latitude should be 4 digits'
      ).lessThanOrEqual(4);

      expect(actual).toBeGreaterThanOrEqual(-5);
      expect(actual).toBeLessThanOrEqual(5);
    });

    it('returns random latitude with custom precision', () => {
      const actual = fakeLocationLatitude(fakerCore, { precision: 7 });

      expect(
        precision(actual),
        'The precision of latitude should be 7 digits'
      ).lessThanOrEqual(7);

      expect(actual).toBeGreaterThanOrEqual(-90);
      expect(actual).toBeLessThanOrEqual(90);
    });
  },
});
