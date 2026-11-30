import { expect, it } from 'vitest';
import { fakeInternetDisplayName } from '../../../src/modules/internet/display-name';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetDisplayName, {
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
      const displayName = fakeInternetDisplayName(fakerCore);

      expect(displayName).toBeTruthy();
      expect(displayName).toBeTypeOf('string');
      expect(displayName).toMatch(/\w/);
    });

    it('should return a random display name with given firstName', () => {
      const displayName = fakeInternetDisplayName(fakerCore, {
        firstName: 'Aiden',
      });

      expect(displayName).toBeTruthy();
      expect(displayName).toBeTypeOf('string');
      expect(displayName).toMatch(/\w/);
      expect(displayName).includes('Aiden');
    });

    it('should return a random display name with given firstName and lastName', () => {
      const displayName = fakeInternetDisplayName(fakerCore, {
        firstName: 'Aiden',
        lastName: 'Harann',
      });

      expect(displayName).toBeTruthy();
      expect(displayName).toBeTypeOf('string');
      expect(displayName).includes('Aiden');
      expect(displayName).toMatch(
        /^Aiden((\d{1,2})|([._]Harann\d{1,2})|([._](Harann)))/
      );
    });
  },
});
