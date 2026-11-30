import { expect, it } from 'vitest';
import { FakerError } from '../../../src/errors/faker-error';
import { fakeStringAlpha } from '../../../src/modules/string/alpha';
import { testsFor } from '../../support/tests-for';

testsFor(fakeStringAlpha, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .captureRepeated('with length parameter', 5, 5)
      .capture('with length', { length: 6 })
      .capture('with length range', { length: { min: 10, max: 20 } })
      .capture('with casing = lower', { casing: 'lower' })
      .capture('with casing = upper', { casing: 'upper' })
      .capture('with casing = mixed', { casing: 'mixed' })
      .capture('with exclude', { exclude: 'abcdefghijk' })
      .capture('with length, casing and exclude', {
        length: 7,
        casing: 'lower',
        exclude: 'lmnopqrstu',
      });
  },
  seeded: (fakerCore) => {
    it('should return single letter when no length provided', () => {
      const actual = fakeStringAlpha(fakerCore);

      expect(actual).toHaveLength(1);
    });

    it('should return any letters when no option is provided', () => {
      const actual = fakeStringAlpha(fakerCore);

      expect(actual).toMatch(/^[a-zA-Z]$/);
    });

    it.each([
      ['upper', /^[A-Z]{250}$/],
      ['lower', /^[a-z]{250}$/],
      ['mixed', /^[a-zA-Z]{250}$/],
    ] as const)('should return %s-case', (casing, pattern) => {
      const actual = fakeStringAlpha(fakerCore, { length: 250, casing });

      expect(actual).toMatch(pattern);
    });

    it('should generate 5 random letters', () => {
      const actual = fakeStringAlpha(fakerCore, 5);

      expect(actual).toHaveLength(5);
    });

    it.each([0, -1, -100])(
      'should return empty string when length is <= 0',
      (length) => {
        const actual = fakeStringAlpha(fakerCore, length);

        expect(actual).toBe('');
      }
    );

    it('should return a random amount of characters', () => {
      const actual = fakeStringAlpha(fakerCore, {
        length: { min: 10, max: 20 },
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');

      expect(actual.length).toBeGreaterThanOrEqual(10);
      expect(actual.length).toBeLessThanOrEqual(20);
    });

    it('should be able to ban some characters', () => {
      const actual = fakeStringAlpha(fakerCore, {
        length: 5,
        casing: 'lower',
        exclude: ['a', 'p'],
      });

      expect(actual).toHaveLength(5);
      expect(actual).toMatch(/^[b-oq-z]{5}$/);
    });

    it('should be able to ban some characters via string', () => {
      const actual = fakeStringAlpha(fakerCore, {
        length: 5,
        casing: 'lower',
        exclude: 'ap',
      });

      expect(actual).toHaveLength(5);
      expect(actual).toMatch(/^[b-oq-z]{5}$/);
    });

    it('should be able handle mistake in excluded characters array', () => {
      const alphaText = fakeStringAlpha(fakerCore, {
        length: 5,
        casing: 'lower',
        exclude: ['a', 'a', 'p'],
      });

      expect(alphaText).toHaveLength(5);
      expect(alphaText).toMatch(/^[b-oq-z]{5}$/);
    });

    it('should throw if all possible characters being excluded (string)', () => {
      const exclude = 'abcdefghijklmnopqrstuvwxyz';
      expect(() =>
        fakeStringAlpha(fakerCore, {
          length: 5,
          casing: 'lower',
          exclude,
        })
      ).toThrow(
        new FakerError(
          'Unable to generate string: No characters to select from.'
        )
      );
    });

    it('should throw if all possible characters being excluded (string[])', () => {
      const exclude = [...'abcdefghijklmnopqrstuvwxyz'];
      expect(() =>
        fakeStringAlpha(fakerCore, {
          length: 5,
          casing: 'lower',
          exclude,
        })
      ).toThrow(
        new FakerError(
          'Unable to generate string: No characters to select from.'
        )
      );
    });

    it('should not mutate the input object', () => {
      const input: {
        length: number;
        casing: 'mixed';
        exclude: string[];
      } = Object.freeze({
        length: 5,
        casing: 'mixed',
        exclude: ['a', '%'],
      });

      expect(() => fakeStringAlpha(fakerCore, input)).not.toThrow();
      expect(input.exclude).toEqual(['a', '%']);
    });
  },
});
