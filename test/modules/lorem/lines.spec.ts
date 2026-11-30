import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeLoremLines } from '../../../src/modules/lorem/lines';
import { testsFor } from '../../support/tests-for';
import { times } from '../../support/times';

testsFor(fakeLoremLines, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with length', 10)
      .capture('with length range', { min: 10, max: 20 });
  },
  seeded: (fakerCore) => {
    it('should return lines', () => {
      const actual = fakeLoremLines(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
    });

    it.each(times(25))('should return %i lines', (lineCount) => {
      const actual = fakeLoremLines(fakerCore, lineCount);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');

      const lines = actual.split('\n');

      expect(lines).toHaveLength(lineCount);
    });

    it('should return a random amount of lines', () => {
      const actual = fakeLoremLines(fakerCore, { min: 10, max: 20 });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');

      const lines = actual.split('\n');

      expect(lines.length).toBeGreaterThanOrEqual(10);
      expect(lines.length).toBeLessThanOrEqual(20);
    });
  },
});
