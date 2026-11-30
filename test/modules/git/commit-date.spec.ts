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
      const commitDate = fakeGitCommitDate(fakerCore);

      expect(commitDate).toBeTruthy();
      expect(commitDate).toBeTypeOf('string');

      const parts = commitDate.split(' ');
      expect(parts).toHaveLength(6);
    });
  },
});
