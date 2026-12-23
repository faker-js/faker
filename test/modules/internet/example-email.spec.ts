import { isEmail } from 'validator';
import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeInternetExampleEmail } from '../../../src/modules/internet/example-email';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetExampleEmail, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with firstName option', { firstName: 'Jane' })
      .capture('with lastName option', { lastName: 'Doe' })
      .capture('with allowSpecialCharacters option', {
        allowSpecialCharacters: true,
      })
      .capture('with all options', {
        allowSpecialCharacters: true,
        firstName: 'Jane',
        lastName: 'Doe',
      });
  },
  seeded: (fakerCore) => {
    it('should return an email with the example suffix', () => {
      const actual = fakeInternetExampleEmail(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isEmail);

      const suffix = actual.split('@', 2)[1];

      expect(suffix).toMatch(/^example\.(com|net|org)$/);
      expect(fakerCore.locale.internet.example_email).toContain(suffix);
    });

    it('should return an email with the example suffix and given firstName', () => {
      const actual = fakeInternetExampleEmail(fakerCore, {
        firstName: 'Aiden.Harann55',
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isEmail);

      const [prefix, suffix] = actual.split('@', 2);

      expect(suffix).toMatch(/^example\.(com|net|org)$/);
      expect(fakerCore.locale.internet.example_email).toContain(suffix);
      expect(prefix).toMatch(/^Aiden.Harann55/);
    });

    it('should return an email with the example suffix and given firstName and lastName', () => {
      const actual = fakeInternetExampleEmail(fakerCore, {
        firstName: 'Aiden',
        lastName: 'Harann',
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isEmail);

      const [prefix, suffix] = actual.split('@', 2);

      expect(prefix).includes('Aiden');
      expect(prefix).includes('Harann');

      expect(suffix).toMatch(/^example\.(com|net|org)$/);
      expect(fakerCore.locale.internet.example_email).toContain(suffix);
      expect(prefix).toMatch(/^Aiden[._]Harann\d*/);
    });

    it('should return an email with special characters', () => {
      const actual = fakeInternetExampleEmail(fakerCore, {
        firstName: 'Mike',
        lastName: 'Smith',
        allowSpecialCharacters: true,
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isEmail);

      const [prefix, suffix] = actual.split('@', 2);

      expect(suffix).toMatch(/^example\.(com|net|org)$/);
      expect(fakerCore.locale.internet.example_email).toContain(suffix);
      expect(prefix).includes('Mike');
      expect(prefix).includes('Smith');
      expect(prefix).toMatch(/^Mike[.!#$%&'*+-/=?^_`{|}~]Smith\d*/);
    });
  },
});
