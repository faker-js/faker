import { expect, it } from 'vitest';
import { FakerError } from '../../../src/errors/faker-error';
import { fakeStringAlphanumeric } from '../../../src/modules/string/alphanumeric';
import { testsFor } from '../../support/tests-for';

testsFor(fakeStringAlphanumeric, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .captureRepeated('with length parameter', 5, 5)
      .capture('with length', { length: 6 })
      .capture('with length range', { length: { min: 10, max: 20 } })
      .capture('with casing = lower', { casing: 'lower' })
      .capture('with casing = upper', { casing: 'upper' })
      .capture('with casing = mixed', { casing: 'mixed' })
      .capture('with exclude', { exclude: 'abcdefghijk12345' })
      .capture('with length, casing and exclude', {
        length: 7,
        casing: 'lower',
        exclude: 'lmnopqrstu67890',
      });
  },
  seeded: (fakerCore) => {
    it('should generate single character when no additional argument was provided', () => {
      const actual = fakeStringAlphanumeric(fakerCore);

      expect(actual).toHaveLength(1);
    });

    it.each([
      ['upper', /^[A-Z0-9]{250}$/],
      ['lower', /^[a-z0-9]{250}$/],
      ['mixed', /^[a-zA-Z0-9]{250}$/],
    ] as const)('should return %s-case', (casing, pattern) => {
      const actual = fakeStringAlphanumeric(fakerCore, { length: 250, casing });

      expect(actual).toMatch(pattern);
    });

    it('should generate 5 random characters', () => {
      const actual = fakeStringAlphanumeric(fakerCore, 5);

      expect(actual).toHaveLength(5);
    });

    it.each([0, -1, -100])(
      'should return empty string when length is <= 0',
      (length) => {
        const actual = fakeStringAlphanumeric(fakerCore, length);

        expect(actual).toBe('');
      }
    );

    it('should return a random amount of characters', () => {
      const actual = fakeStringAlphanumeric(fakerCore, {
        length: { min: 10, max: 20 },
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');

      expect(actual.length).toBeGreaterThanOrEqual(10);
      expect(actual.length).toBeLessThanOrEqual(20);
    });

    it('should be able to ban all alphabetic characters', () => {
      const exclude = [...'abcdefghijklmnopqrstuvwxyz'];
      const alphaText = fakeStringAlphanumeric(fakerCore, {
        length: 5,
        casing: 'lower',
        exclude,
      });

      expect(alphaText).toHaveLength(5);
      for (const excludedChar of exclude) {
        expect(alphaText).not.toContain(excludedChar);
      }
    });

    it('should be able to ban all alphabetic characters via string', () => {
      const exclude = 'abcdefghijklmnopqrstuvwxyz';
      const alphaText = fakeStringAlphanumeric(fakerCore, {
        length: 5,
        casing: 'lower',
        exclude,
      });

      expect(alphaText).toHaveLength(5);
      for (const excludedChar of exclude) {
        expect(alphaText).not.toContain(excludedChar);
      }
    });

    it('should be able to ban all numeric characters', () => {
      const exclude = [...'0123456789'];
      const alphaText = fakeStringAlphanumeric(fakerCore, {
        length: 5,
        exclude,
      });

      expect(alphaText).toHaveLength(5);
      for (const excludedChar of exclude) {
        expect(alphaText).not.toContain(excludedChar);
      }
    });

    it('should be able to ban all numeric characters via string', () => {
      const exclude = '0123456789';
      const alphaText = fakeStringAlphanumeric(fakerCore, {
        length: 5,
        exclude,
      });

      expect(alphaText).toHaveLength(5);
      for (const excludedChar of exclude) {
        expect(alphaText).not.toContain(excludedChar);
      }
    });

    it('should be able to handle mistake in excluded characters array', () => {
      const alphaText = fakeStringAlphanumeric(fakerCore, {
        length: 5,
        casing: 'lower',
        exclude: ['a', 'p', 'a'],
      });

      expect(alphaText).toHaveLength(5);
      expect(alphaText).toMatch(/^[0-9b-oq-z]{5}$/);
    });

    it('should throw if all possible characters being excluded (string)', () => {
      const exclude = 'abcdefghijklmnopqrstuvwxyz0123456789';
      expect(() =>
        fakeStringAlphanumeric(fakerCore, {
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
      const exclude = [...'abcdefghijklmnopqrstuvwxyz0123456789'];
      expect(() =>
        fakeStringAlphanumeric(fakerCore, {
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
        exclude: string[];
      } = Object.freeze({
        length: 5,
        exclude: ['a', '0', '%'],
      });

      expect(() => fakeStringAlphanumeric(fakerCore, input)).not.toThrow();
      expect(input.exclude).toEqual(['a', '0', '%']);
    });
  },
});
