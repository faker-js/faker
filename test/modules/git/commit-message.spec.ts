import { expect, it } from 'vitest';
import { fakeGitCommitMessage } from '../../../src/modules/git/commit-message';
import { testsFor } from '../../support/tests-for';

testsFor(fakeGitCommitMessage, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random commitMessage', () => {
      const commitMessage = fakeGitCommitMessage(fakerCore);

      expect(commitMessage).toBeTruthy();
      expect(commitMessage).toBeTypeOf('string');

      const parts = commitMessage.split(' ');
      expect(parts.length).toBeGreaterThanOrEqual(3);
    });
  },
});
