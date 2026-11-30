import { isSlug } from 'validator';
import { expect, it } from 'vitest';
import { Faker } from '../../../src';
import { fakeGitBranch } from '../../../src/modules/git/branch';
import { testsFor } from '../../support/tests-for';

testsFor(fakeGitBranch, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it.each([
      ['local area network', 'parse', 'local-area-network-parse'],
      ['program', 'in stukjes snijden', 'program-in-stukjes-snijden'],
      [
        'local area network',
        'in stukjes snijden',
        'local-area-network-in-stukjes-snijden',
      ],
    ])('should replace all spaces in "%s" and "%s"', (noun, verb, expected) => {
      const customFaker = new Faker({
        locale: { hacker: { noun: [noun], verb: [verb] } },
      });

      expect(customFaker.git.branch()).toBe(expected);
    });

    it('should return a random branch', () => {
      const branch = fakeGitBranch(fakerCore);

      expect(branch).toBeTruthy();
      expect(branch).toBeTypeOf('string');
      expect(branch).toSatisfy(isSlug);
    });
  },
});
