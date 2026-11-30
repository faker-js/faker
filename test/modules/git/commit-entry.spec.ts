import { isEmail } from 'validator';
import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeGitCommitEntry } from '../../../src/modules/git/commit-entry';
import { testsFor } from '../../support/tests-for';

const refDate = '2020-01-01T00:00:00.000Z';

function isValidCommitAuthor(email: string): boolean {
  // `validator.isEmail()` does not support display names
  // that contain unquoted characters like . output by Git so we need
  // to quote the display name
  const quotedEmail = email.replace(/^(.*) </, '"$1" <');
  return isEmail(quotedEmail, {
    require_display_name: true,
  });
}

testsFor(fakeGitCommitEntry, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('with only string refDate', { refDate })
      .capture('with only Date refDate', { refDate: new Date(refDate) })
      .capture('with only number refDate', {
        refDate: new Date(refDate).getTime(),
      });
  },
  seeded: (fakerCore) => {
    it('should return a valid random commitEntry', () => {
      const commitEntry = fakeGitCommitEntry(fakerCore);

      expect(commitEntry).toBeTruthy();
      expect(commitEntry).toBeTypeOf('string');

      const parts = commitEntry.split(/\r?\n/);

      expect(parts.length).toBeGreaterThanOrEqual(6);
      expect(parts.length).toBeLessThanOrEqual(7);

      expect(parts[0]).toMatch(/^commit [a-f0-9]+$/);

      const authorPrefix = 'Author: ';
      if (parts.length === 7) {
        expect(parts[1]).toMatch(/^Merge: [a-f0-9]+ [a-f0-9]+$/);
        expect(parts[2]).toStartWith(authorPrefix);
        expect(parts[2].substring(8)).toSatisfy(isValidCommitAuthor);
        expect(parts[3]).toMatch(/^Date: .+$/);
        expect(parts[4]).toBe('');
        expect(parts[5]).toMatch(/^\s{4}.+$/);
      } else {
        expect(parts[1]).toStartWith(authorPrefix);
        expect(parts[1].substring(8)).toSatisfy(isValidCommitAuthor);
        expect(parts[2]).toMatch(/^Date: .+$/);
        expect(parts[3]).toBe('');
        expect(parts[4]).toMatch(/^\s{4}.+$/);
      }
    });

    it('should return a random commitEntry with a default end of line character of "\r\n"', () => {
      const commitEntry = fakeGitCommitEntry(fakerCore);
      const parts = commitEntry.split('\r\n');

      expect(parts.length).toBeGreaterThanOrEqual(6);
      expect(parts.length).toBeLessThanOrEqual(7);
    });

    it('should return a random commitEntry with a configured end of line character of "\r\n" with eol = CRLF', () => {
      const commitEntry = fakeGitCommitEntry(fakerCore, {
        eol: 'CRLF',
      });
      const parts = commitEntry.split('\r\n');

      expect(parts.length).toBeGreaterThanOrEqual(6);
      expect(parts.length).toBeLessThanOrEqual(7);
    });

    it('should return a random commitEntry with a configured end of line character of "\n" with eol = LF', () => {
      const commitEntry = fakeGitCommitEntry(fakerCore, {
        eol: 'LF',
      });
      const parts = commitEntry.split('\n');

      expect(parts.length).toBeGreaterThanOrEqual(6);
      expect(parts.length).toBeLessThanOrEqual(7);

      expect(commitEntry).not.contains('\r\n');
    });
  },
});
