import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeInternetUsername } from '../../../src/modules/internet/username';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetUsername, {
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
    it('should return a random username', () => {
      const actual = fakeInternetUsername(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toMatch(/\w/);
    });

    it('should return a random username with given firstName', () => {
      const actual = fakeInternetUsername(fakerCore, { firstName: 'Aiden' });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toMatch(/\w/);
      expect(actual).includes('Aiden');
    });

    it('should return a random username with given firstName and lastName', () => {
      const actual = fakeInternetUsername(fakerCore, {
        firstName: 'Aiden',
        lastName: 'Harann',
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).includes('Aiden');
      expect(actual).includes('Harann');
      expect(actual).toMatch(/^Aiden[._]Harann\d*/);
    });

    it('should strip accents', () => {
      const actual = fakeInternetUsername(fakerCore, {
        firstName: 'Adèle',
        lastName: 'Smith',
      });

      expect(actual).includes('Adele');
      expect(actual).includes('Smith');
    });

    it('should transliterate Cyrillic', () => {
      const actual = fakeInternetUsername(fakerCore, {
        firstName: 'Амос',
        lastName: 'Васильев',
      });

      expect(actual).includes('Amos');
    });

    it('should transliterate Georgian', () => {
      const actual = fakeInternetUsername(fakerCore, {
        firstName: 'გიორგი',
        lastName: 'ბერიძე',
      });

      expect(actual).toMatch(/^giorgi[._]beridze\d*$/);
    });

    it('should transliterate every letter of the Georgian alphabet', () => {
      const actual = fakeInternetUsername(fakerCore, {
        firstName: 'აბგდევზთიკლმნოპჟრ',
        lastName: 'სტუფქღყშჩცძწჭხჯჰ',
      });

      expect(actual).toMatch(
        /^abgdevztiklmnopzhr[._]stupkghqshchtsdztschkhjh\d*$/
      );
    });

    it('should transliterate Latin letters without a Unicode decomposition', () => {
      const actual = fakeInternetUsername(fakerCore, {
        firstName: 'ÆæÐðĐđØøÞþŁłı',
        lastName: 'ƏəƆɔƐɛẞß',
      });

      expect(actual).toMatch(/^AeaeDdDdOoThthLli[._]EeOoEeSsss\d*$/);
    });

    it('should provide a fallback for Chinese etc', () => {
      const actual = fakeInternetUsername(fakerCore, {
        firstName: '大羽',
        lastName: '陳',
      });

      expect(actual).includes('hlzp8d');
    });

    it('should provide a fallback special unicode characters', () => {
      const actual = fakeInternetUsername(fakerCore, {
        firstName: '🐼',
        lastName: '❤️',
      });

      expect(actual).includes('2qt8');
    });
  },
});
