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
      const recordLocator = fakeAirlineRecordLocator(fakerCore);
      expect(recordLocator).toMatch(/^[A-HJ-KM-NP-Z]{6}$/);
    });

    it('should allow numeric characters', () => {
      const recordLocator = fakeAirlineRecordLocator(fakerCore, {
        allowNumerics: true,
      });
      expect(recordLocator).toMatch(/^[2-9A-HJ-KM-NP-Z]{6}$/);
    });

    it('should allow visually similar characters', () => {
      const recordLocator = fakeAirlineRecordLocator(fakerCore, {
        allowVisuallySimilarCharacters: true,
      });
      expect(recordLocator).toMatch(/^[A-Z]{6}$/);
    });

    it('should allow both numeric and visually similar characters', () => {
      const recordLocator = fakeAirlineRecordLocator(fakerCore, {
        allowNumerics: true,
        allowVisuallySimilarCharacters: true,
      });
      expect(recordLocator).toMatch(/^[0-9A-Z]{6}$/);
    });
  },
});
