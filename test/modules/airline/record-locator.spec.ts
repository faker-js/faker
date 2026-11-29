import { expect, it } from 'vitest';
import { fakeAirlineRecordLocator } from '../../../src/modules/airline/record-locator';
import { testsFor } from '../../support/tests-for';

testsFor(fakeAirlineRecordLocator, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('allowNumerics', { allowNumerics: true })
      .capture('allowVisuallySimilarCharacters', {
        allowVisuallySimilarCharacters: true,
      })
      .capture('both allowNumerics and allowVisuallySimilarCharacters', {
        allowNumerics: true,
        allowVisuallySimilarCharacters: true,
      });
  },
  seeded: (fakerCore) => {
    it('should use the default values when not passing arguments', () => {
      const actual = fakeAirlineRecordLocator(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual).toMatch(/^[A-HJ-KM-NP-Z]{6}$/);
    });

    it('should allow numeric characters', () => {
      const actual = fakeAirlineRecordLocator(fakerCore, {
        allowNumerics: true,
      });

      expect(actual).toMatch(/^[2-9A-HJ-KM-NP-Z]{6}$/);
    });

    it('should allow visually similar characters', () => {
      const actual = fakeAirlineRecordLocator(fakerCore, {
        allowVisuallySimilarCharacters: true,
      });

      expect(actual).toMatch(/^[A-Z]{6}$/);
    });

    it('should allow both numeric and visually similar characters', () => {
      const actual = fakeAirlineRecordLocator(fakerCore, {
        allowNumerics: true,
        allowVisuallySimilarCharacters: true,
      });

      expect(actual).toMatch(/^[0-9A-Z]{6}$/);
    });
  },
});
