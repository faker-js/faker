import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeLoremParagraphs } from '../../../src/modules/lorem/paragraphs';
import { testsFor } from '../../support/tests-for';
import { times } from '../../support/times';

testsFor(fakeLoremParagraphs, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with length', 10)
      .capture('with length range', { min: 10, max: 20 });
  },
  seeded: (fakerCore) => {
    it('should return paragraphs', () => {
      const actual = fakeLoremParagraphs(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual.at(-1)).toBe('.');
    });

    it.each(times(5))('should return %i paragraphs', (paragraphCount) => {
      const actual = fakeLoremParagraphs(fakerCore, paragraphCount);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual.at(-1)).toBe('.');

      const paragraphs = actual.split('\n');

      expect(paragraphs).toHaveLength(paragraphCount);
    });

    it.each(times(5))(
      'should return %i paragraphs separated by \\n\\n',
      (paragraphCount) => {
        const separator = '\n\n';
        const actual = fakeLoremParagraphs(
          fakerCore,
          paragraphCount,
          separator
        );

        expect(actual).toBeTruthy();
        expect(actual).toBeTypeOf('string');
        expect(actual.at(-1)).toBe('.');

        const paragraphs = actual.split(separator);

        expect(paragraphs).toHaveLength(paragraphCount);
      }
    );

    it('should return a random amount of paragraphs', () => {
      const actual = fakeLoremParagraphs(fakerCore, { min: 10, max: 20 });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');

      const paragraphs = actual.split('\n');

      expect(paragraphs.length).toBeGreaterThanOrEqual(10);
      expect(paragraphs.length).toBeLessThanOrEqual(20);
    });
  },
});
