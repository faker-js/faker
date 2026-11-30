import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeLoremWords } from '../../../src/modules/lorem/words';
import { testsFor } from '../../support/tests-for';
import { times } from '../../support/times';

testsFor(fakeLoremWords, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with length', 10)
      .capture('with length range', { min: 10, max: 20 });
  },
  seeded: (fakerCore) => {
    it('should return three random values from words array', () => {
      const actual = fakeLoremWords(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');

      const words = actual.split(' ');

      expect(words).toHaveLength(3);

      for (const word of words) {
        expect(fakerCore.locale.lorem.word).toContain(word);
      }
    });

    it.each(times(25))(
      'should return %i random values from words array',
      (num) => {
        const actual = fakeLoremWords(fakerCore, num);

        expect(actual).toBeTruthy();
        expect(actual).toBeTypeOf('string');

        const words = actual.split(' ');

        expect(words).toHaveLength(num);

        for (const word of words) {
          expect(fakerCore.locale.lorem.word).toContain(word);
        }
      }
    );

    it('should return a random amount of words', () => {
      const actual = fakeLoremWords(fakerCore, { min: 10, max: 20 });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');

      const words = actual.split(' ');

      expect(words.length).toBeGreaterThanOrEqual(10);
      expect(words.length).toBeLessThanOrEqual(20);

      for (const word of words) {
        expect(fakerCore.locale.lorem.word).toContain(word);
      }
    });
  },
});
