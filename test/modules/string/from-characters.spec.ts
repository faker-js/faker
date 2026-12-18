import { expect, it } from 'vitest';
import { FakerError } from '../../../src/errors/faker-error';
import { fakeStringFromCharacters } from '../../../src/modules/string/from-characters';
import { testsFor } from '../../support/tests-for';

testsFor(fakeStringFromCharacters, {
  snapshots: (registry) => {
    registry
      .capture('with string characters', 'foobar')
      .capture('with string[] characters', [...'foobar'])
      .capture('with string characters and length', 'foobar', 5)
      .capture('with string[] characters and length', [...'foobar'], 5)
      .capture('with string characters and length range', 'foobar', {
        min: 10,
        max: 20,
      })
      .capture('with string[] characters and length range', [...'foobar'], {
        min: 10,
        max: 20,
      });
  },
  seeded: (fakerCore) => {
    it('should return single character when no length provided', () => {
      const actual = fakeStringFromCharacters(fakerCore, 'foobar');

      expect(actual).toHaveLength(1);
    });

    it('should only contain characters from provided string', () => {
      const actual = fakeStringFromCharacters(fakerCore, 'foobar');

      expect(actual).toMatch(/^[foobar]$/);
    });

    it('should generate 5 random letters', () => {
      const actual = fakeStringFromCharacters(fakerCore, 'foobar', 5);

      expect(actual).toHaveLength(5);
    });

    it.each([0, -1, -100])(
      'should return empty string when length is <= 0',
      (length) => {
        const actual = fakeStringFromCharacters(fakerCore, 'foobar', length);

        expect(actual).toBe('');
      }
    );

    it('should return a random amount of characters', () => {
      const actual = fakeStringFromCharacters(fakerCore, 'foobar', {
        min: 10,
        max: 20,
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');

      expect(actual.length).toBeGreaterThanOrEqual(10);
      expect(actual.length).toBeLessThanOrEqual(20);
    });

    it('should throw if no characters are passed (string)', () => {
      expect(() => fakeStringFromCharacters(fakerCore, '')).toThrow(
        new FakerError(
          'Unable to generate string: No characters to select from.'
        )
      );
    });

    it('should throw if no characters are passed (string[])', () => {
      expect(() => fakeStringFromCharacters(fakerCore, [])).toThrow(
        new FakerError(
          'Unable to generate string: No characters to select from.'
        )
      );
    });
  },
});
