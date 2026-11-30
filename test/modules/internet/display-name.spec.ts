import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeInternetDisplayName } from '../../../src/modules/internet/display-name';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetDisplayName, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with firstName option', { firstName: 'Jane' })
      .capture('with lastName option', { lastName: 'Doe' })
      .capture('with all option', { firstName: 'Jane', lastName: 'Doe' })
      .capture('with Latin names', { firstName: 'Jane', lastName: 'Doe' })
      .capture('with accented names', {
        firstName: 'Hélene',
        lastName: 'Müller',
      })
      .capture('with Cyrillic names', {
        firstName: 'Фёдор',
        lastName: 'Достоевский',
      })
      .capture('with Chinese names', { firstName: '大羽', lastName: '陳' });
  },
  seeded: (fakerCore) => {
    it('should return a random display name', () => {
      const actual = fakeInternetDisplayName(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toMatch(/\w/);
    });

    it('should return a random display name with given firstName', () => {
      const actual = fakeInternetDisplayName(fakerCore, {
        firstName: 'Aiden',
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toMatch(/\w/);
      expect(actual).includes('Aiden');
    });

    it('should return a random display name with given firstName and lastName', () => {
      const actual = fakeInternetDisplayName(fakerCore, {
        firstName: 'Aiden',
        lastName: 'Harann',
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).includes('Aiden');
      expect(actual).toMatch(
        /^Aiden((\d{1,2})|([._]Harann\d{1,2})|([._](Harann)))/
      );
    });
  },
});
