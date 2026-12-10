import { isSlug } from 'validator';
import { expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import en from '../../../src/locales/en';
import { fakeGitBranch } from '../../../src/modules/git/branch';
import { testsFor } from '../../support/tests-for';

testsFor(fakeGitBranch, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random branch', () => {
      const actual = fakeGitBranch(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isSlug);
    });
  },
  manual: () => {
    it.each([
      ['local area network', 'parse', 'local-area-network-parse'],
      ['program', 'in stukjes snijden', 'program-in-stukjes-snijden'],
      [
        'local area network',
        'in stukjes snijden',
        'local-area-network-in-stukjes-snijden',
      ],
    ])('should replace all spaces in "%s" and "%s"', (noun, verb, expected) => {
      const fakerCore = createFakerCore({
        locale: { hacker: { noun: [noun], verb: [verb] } },
      });
      const actual = fakeGitBranch(fakerCore);

      expect(actual).toBe(expected);
    });
  },
});
