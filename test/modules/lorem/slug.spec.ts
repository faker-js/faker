import { isSlug } from 'validator';
import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeLoremSlug } from '../../../src/modules/lorem/slug';
import { testsFor } from '../../support/tests-for';
import { times } from '../../support/times';

testsFor(fakeLoremSlug, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with length', 10)
      .capture('with length range', { min: 10, max: 20 });
  },
  seeded: (fakerCore) => {
    it('should return a slug', () => {
      const actual = fakeLoremSlug(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isSlug);
    });

    it.each(times(25))(
      'should return a slug combined from %i words',
      (wordCount) => {
        const actual = fakeLoremSlug(fakerCore, wordCount);

        expect(actual).toBeTruthy();
        expect(actual).toBeTypeOf('string');

        const words = actual.split('-');

        expect(words).toHaveLength(wordCount);

        if (wordCount > 1) {
          expect(actual).toSatisfy(isSlug);
        }
      }
    );
  },
});
