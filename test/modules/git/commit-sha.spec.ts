import { isHexadecimal } from 'validator';
import { expect, it } from 'vitest';
import { fakeGitCommitSha } from '../../../src/modules/git/commit-sha';
import { testsFor } from '../../support/tests-for';

testsFor(fakeGitCommitSha, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with length 7', { length: 7 })
      .capture('with length 8', { length: 8 });
  },
  seeded: (fakerCore) => {
    it('should return a random full commitSha', () => {
      const actual = fakeGitCommitSha(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isHexadecimal);
      expect(actual).toHaveLength(40);
    });

    it.each([
      ['GitHub', 7],
      ['GitLab', 8],
    ])('should return a random short commitSha for %s', (_provider, length) => {
      const actual = fakeGitCommitSha(fakerCore, { length });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isHexadecimal);
      expect(actual).toHaveLength(length);
    });
  },
});
