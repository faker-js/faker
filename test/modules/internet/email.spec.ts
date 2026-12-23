import { isEmail } from 'validator';
import { expect, it } from 'vitest';
import { allFakers } from '../../../src/locale';
import en from '../../../src/locales/en';
import { fakeInternetEmail } from '../../../src/modules/internet/email';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetEmail, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with firstName option', { firstName: 'Jane' })
      .capture('with lastName option', { lastName: 'Doe' })
      .capture('with provider option', { provider: 'fakerjs.dev' })
      .capture('with allowSpecialCharacters option', {
        allowSpecialCharacters: true,
      })
      .capture('with all options', {
        allowSpecialCharacters: true,
        firstName: 'Jane',
        lastName: 'Doe',
        provider: 'fakerjs.dev',
      });
  },
  seeded: (fakerCore) => {
    it('should return an email', () => {
      const actual = fakeInternetEmail(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isEmail);

      const [, suffix] = actual.split('@', 2);

      expect(fakerCore.locale.internet.free_email).toContain(suffix);
    });

    it('should return an email with given firstName', () => {
      const actual = fakeInternetEmail(fakerCore, {
        firstName: 'Aiden.Harann55',
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isEmail);

      const [prefix, suffix] = actual.split('@', 2);

      expect(prefix).includes('Aiden.Harann55');
      expect(prefix).toMatch(
        /^(Aiden\.Harann55((\d{1,2})|([._][A-Za-z]*(\d{1,2})?)))/
      );
      expect(fakerCore.locale.internet.free_email).toContain(suffix);
    });

    it('should not allow an email that starts or ends with a .', () => {
      const actual = fakeInternetEmail(fakerCore, {
        firstName: '...Aiden...',
        lastName: '...Doe...',
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isEmail);

      const [prefix] = actual.split('@', 1);

      expect(prefix).not.toMatch(/^\./);
      expect(prefix).not.toMatch(/\.$/);
    });

    it('should not allow an email with multiple dots', () => {
      const actual = fakeInternetEmail(fakerCore, { firstName: 'Ai....den' });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isEmail);

      const [prefix] = actual.split('@', 1);

      //expect it not to contain multiple .s
      expect(prefix).not.toMatch(/\.{2,}/);
    });

    it('should return an email with given firstName and lastName', () => {
      const actual = fakeInternetEmail(fakerCore, {
        firstName: 'Aiden',
        lastName: 'Harann',
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isEmail);

      const [prefix, suffix] = actual.split('@', 2);

      expect(prefix).includes('Aiden');
      expect(prefix).includes('Harann');
      expect(prefix).toMatch(/^Aiden[._]Harann\d*/);
      expect(fakerCore.locale.internet.free_email).toContain(suffix);
    });

    it('should return a valid email for very long names', () => {
      const longFirstName = 'Elizabeth Alexandra Mary Jane Annabel Victoria';
      const longSurname = 'Smith Jones Davidson Brown White Greene Black';
      const actual = fakeInternetEmail(fakerCore, {
        firstName: longFirstName,
        lastName: longSurname,
      });
      // should truncate to 50 chars
      // e.g. ElizabethAlexandraMaryJaneAnnabelVictoria.SmithJon@yahoo.com
      expect(actual).toSatisfy(isEmail);

      const localPart = actual.split('@', 1)[0];

      expect(localPart.length).toBeLessThanOrEqual(50);
    });

    it('should return a valid email for names with invalid chars', () => {
      const actual = fakeInternetEmail(fakerCore, {
        firstName: 'Matthew (Matt)',
        lastName: 'Smith',
      });
      // should strip invalid chars
      // e.g. MatthewMatt_Smith@yahoo.com
      expect(actual).toSatisfy(isEmail);
    });

    it('should return an email with special characters', () => {
      const actual = fakeInternetEmail(fakerCore, {
        firstName: 'Mike',
        lastName: 'Smith',
        allowSpecialCharacters: true,
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isEmail);

      const [prefix, suffix] = actual.split('@', 2);

      expect(prefix).toMatch(/^Mike[.!#$%&'*+-/=?^_`{|}~]Smith\d*/);
      expect(fakerCore.locale.internet.free_email).toContain(suffix);
    });
  },
  manual: () => {
    it.each(Object.entries(allFakers))(
      'should return a valid email in %s',
      (localeName, { fakerCore }) => {
        if (localeName === 'base') {
          return;
        }

        const actual = fakeInternetEmail(fakerCore);

        expect(actual).toBeTruthy();
        expect(actual).toBeTypeOf('string');
        expect(actual).toSatisfy(isEmail);
      }
    );
  },
});
