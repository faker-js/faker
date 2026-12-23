import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeGitCommitMessage } from '../../../src/modules/git/commit-message';
import { testsFor } from '../../support/tests-for';

testsFor(fakeGitCommitMessage, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random commitMessage', () => {
      const actual = fakeGitCommitMessage(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');

      const parts = actual.split(' ');

      expect(parts.length).toBeGreaterThanOrEqual(3);
    });
  },
});
