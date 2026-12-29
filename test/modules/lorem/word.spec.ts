import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeLoremWord } from '../../../src/modules/lorem/word';
import { testsFor } from '../../support/tests-for';
import { times } from '../../support/times';

testsFor(fakeLoremWord, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with length', 10)
      .capture('with options.length', { length: 10 })
      .capture('with options.strategy', { strategy: 'shortest' })
      .capture('with options.length and options.strategy', {
        length: { min: 18, max: 20 },
        strategy: 'closest',
      });
  },
  seeded: (fakerCore) => {
    it('should return random value from word array', () => {
      const actual = fakeLoremWord(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.lorem.word).toContain(actual);
    });

    // INFO @Shinigami92 2022-02-11: Seems there are only words with a max length of 14 characters
    it.each(times(14))(
      'should return random value from word array with a max length of %i characters',
      (length) => {
        const actual = fakeLoremWord(fakerCore, length);

        expect(actual).toBeTruthy();
        expect(actual).toBeTypeOf('string');
        expect(fakerCore.locale.lorem.word).toContain(actual);
        expect(actual).toHaveLength(length);
      }
    );

    it('should throw by default when no word matches the requested length', () => {
      expect(() => fakeLoremWord(fakerCore, { length: 100 })).toThrow(
        'No words found that match the given length.'
      );
    });
  },
});
