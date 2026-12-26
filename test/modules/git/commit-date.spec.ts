import { expect, it } from 'vitest';
import { fakeGitCommitDate } from '../../../src/modules/git/commit-date';
import { testsFor } from '../../support/tests-for';

const refDate = '2020-01-01T00:00:00.000Z';

testsFor(fakeGitCommitDate, {
  snapshots: (registry) => {
    registry
      .capture('with only string refDate', { refDate })
      .capture('with only Date refDate', { refDate: new Date(refDate) })
      .capture('with only number refDate', {
        refDate: new Date(refDate).getTime(),
      });
  },
  seeded: (fakerCore) => {
    it('should return a random commitDate', () => {
      const actual = fakeGitCommitDate(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');

      const parts = actual.split(' ');

      expect(parts).toHaveLength(6);
    });

    it('should return a commitDate within one day before refDate', () => {
      const actual = new Date(fakeGitCommitDate(fakerCore, { refDate }));

      expect(actual.getTime()).toBeLessThanOrEqual(Date.parse(refDate));
      expect(actual.getTime()).toBeGreaterThanOrEqual(
        Date.parse(refDate) - 24 * 60 * 60 * 1000
      );
    });
  },
});
