import { isISBN } from 'validator';
import { expect, it } from 'vitest';
import { fakeCommerceIsbn } from '../../../src/modules/commerce/isbn';
import { testsFor } from '../../support/tests-for';

testsFor(fakeCommerceIsbn, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with variant 10', 10)
      .capture('with variant 13', 13)
      .capture('with variant 10 and space separators', {
        variant: 10,
        separator: ' ',
      })
      .capture('with space separators', { separator: ' ' });
  },
  seeded: (fakerCore) => {
    it('should return ISBN-13 with hyphen separators when not passing arguments', () => {
      const isbn = fakeCommerceIsbn(fakerCore);

      expect(isbn).toBeTruthy();
      expect(isbn).toBeTypeOf('string');
      expect(isbn, 'The expected match should be ISBN-13 with hyphens').toMatch(
        /^978-[01]-[\d-]{9}-\d$/
      );
      expect(isbn).toSatisfy((isbn: string) => isISBN(isbn, 13));
    });

    it('should return ISBN-10 with hyphen separators when passing variant 10 as argument', () => {
      const isbn = fakeCommerceIsbn(fakerCore, 10);

      expect(isbn, 'The expected match should be ISBN-10 with hyphens').toMatch(
        /^[01]-[\d-]{9}-[\dX]$/
      );
      expect(isbn).toSatisfy((isbn: string) => isISBN(isbn, 10));
    });

    it('should return ISBN-13 with hyphen separators when passing variant 13 as argument', () => {
      const isbn = fakeCommerceIsbn(fakerCore, 13);

      expect(isbn, 'The expected match should be ISBN-13 with hyphens').toMatch(
        /^978-[01]-[\d-]{9}-\d$/
      );
      expect(isbn).toSatisfy((isbn: string) => isISBN(isbn, 13));
    });

    it('should return ISBN-10 with space separators when passing variant 10 and space separators as argument', () => {
      const isbn = fakeCommerceIsbn(fakerCore, { variant: 10, separator: ' ' });

      expect(
        isbn,
        'The expected match should be ISBN-10 with space separators'
      ).toMatch(/^[01] [\d ]{9} [\dX]$/);
      expect(isbn).toSatisfy((isbn: string) => isISBN(isbn, 10));
    });

    it('should return ISBN-13 with space separators when passing space separators as argument', () => {
      const isbn = fakeCommerceIsbn(fakerCore, { separator: ' ' });

      expect(
        isbn,
        'The expected match should be ISBN-13 with space separators'
      ).toMatch(/^978 [01] [\d ]{9} \d$/);
      expect(isbn).toSatisfy((isbn: string) => isISBN(isbn, 13));
    });
  },
});
