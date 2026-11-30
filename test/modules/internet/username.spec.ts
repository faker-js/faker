import { expect, it } from 'vitest';
import { fakeInternetUsername } from '../../../src/modules/internet/username';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetUsername, {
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
    it('should return a random username', () => {
      const username = fakeInternetUsername(fakerCore);

      expect(username).toBeTruthy();
      expect(username).toBeTypeOf('string');
      expect(username).toMatch(/\w/);
    });

    it('should return a random username with given firstName', () => {
      const username = fakeInternetUsername(fakerCore, { firstName: 'Aiden' });

      expect(username).toBeTruthy();
      expect(username).toBeTypeOf('string');
      expect(username).toMatch(/\w/);
      expect(username).includes('Aiden');
    });

    it('should return a random username with given firstName and lastName', () => {
      const username = fakeInternetUsername(fakerCore, {
        firstName: 'Aiden',
        lastName: 'Harann',
      });

      expect(username).toBeTruthy();
      expect(username).toBeTypeOf('string');
      expect(username).includes('Aiden');
      expect(username).includes('Harann');
      expect(username).toMatch(/^Aiden[._]Harann\d*/);
    });

    it('should strip accents', () => {
      const username = fakeInternetUsername(fakerCore, {
        firstName: 'Adèle',
        lastName: 'Smith',
      });
      expect(username).includes('Adele');
      expect(username).includes('Smith');
    });

    it('should transliterate Cyrillic', () => {
      const username = fakeInternetUsername(fakerCore, {
        firstName: 'Амос',
        lastName: 'Васильев',
      });
      expect(username).includes('Amos');
    });

    it('should provide a fallback for Chinese etc', () => {
      const username = fakeInternetUsername(fakerCore, {
        firstName: '大羽',
        lastName: '陳',
      });
      expect(username).includes('hlzp8d');
    });

    it('should provide a fallback special unicode characters', () => {
      const username = fakeInternetUsername(fakerCore, {
        firstName: '🐼',
        lastName: '❤️',
      });
      expect(username).includes('2qt8');
    });
  },
});
