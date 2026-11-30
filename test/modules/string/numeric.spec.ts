import { expect, it } from 'vitest';
import { FakerError } from '../../../src/errors/faker-error';
import { fakeStringNumeric } from '../../../src/modules/string/numeric';
import { testsFor } from '../../support/tests-for';
import { times } from '../../support/times';

testsFor(fakeStringNumeric, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .captureRepeated('with length parameter', 5, 5)
      .capture('with length', { length: 6 })
      .capture('with length range', { length: { min: 10, max: 20 } })
      .capture('with allowLeadingZeros', { allowLeadingZeros: false })
      .capture('with exclude', { exclude: '12345' })
      .capture('with length, allowLeadingZeros and exclude', {
        length: 7,
        allowLeadingZeros: true,
        exclude: '12345',
      });
  },
  seeded: (fakerCore) => {
    it('should return single digit when no length provided', () => {
      const actual = fakeStringNumeric(fakerCore);

      expect(actual).toHaveLength(1);
      expect(actual).toMatch(/^[0-9]$/);
    });

    it.each(times(100))(
      'should generate random value with a length of %s',
      (length) => {
        const actual = fakeStringNumeric(fakerCore, length);

        expect(actual).toHaveLength(length);
        expect(actual).toMatch(/^[0-9]*$/);
      }
    );

    it('should return a random amount of characters', () => {
      const actual = fakeStringNumeric(fakerCore, {
        length: { min: 10, max: 20 },
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');

      expect(actual.length).toBeGreaterThanOrEqual(10);
      expect(actual.length).toBeLessThanOrEqual(20);
    });

    it('should return empty string with a length of 0', () => {
      const actual = fakeStringNumeric(fakerCore, 0);

      expect(actual).toHaveLength(0);
    });

    it('should return empty string with a negative length', () => {
      const actual = fakeStringNumeric(fakerCore, -10);

      expect(actual).toHaveLength(0);
    });

    it('should return a valid numeric string with provided length', () => {
      const actual = fakeStringNumeric(fakerCore, 1000);

      expect(actual).toBeTypeOf('string');
      expect(actual).toHaveLength(1000);
      expect(actual).toMatch(/^[0-9]+$/);
    });

    it('should allow leading zeros via option', () => {
      const actual = fakeStringNumeric(fakerCore, {
        length: 15,
        allowLeadingZeros: true,
      });

      expect(actual).toMatch(/^[0-9]+$/);
    });

    it('should allow leading zeros via option and all other digits excluded', () => {
      const actual = fakeStringNumeric(fakerCore, {
        length: 4,
        allowLeadingZeros: true,
        exclude: [...'123456789'],
      });

      expect(actual).toBe('0000');
    });

    it('should allow leading zeros via option and all other digits excluded via string', () => {
      const actual = fakeStringNumeric(fakerCore, {
        length: 4,
        allowLeadingZeros: true,
        exclude: '123456789',
      });

      expect(actual).toBe('0000');
    });

    it('should fail on leading zeros via option and all other digits excluded', () => {
      expect(() =>
        fakeStringNumeric(fakerCore, {
          length: 4,
          allowLeadingZeros: false,
          exclude: [...'123456789'],
        })
      ).toThrow(
        new FakerError(
          'Unable to generate numeric string, because all possible digits are excluded.'
        )
      );
    });

    it('should fail on leading zeros via option and all other digits excluded via string', () => {
      expect(() =>
        fakeStringNumeric(fakerCore, {
          length: 4,
          allowLeadingZeros: false,
          exclude: '123456789',
        })
      ).toThrow(
        new FakerError(
          'Unable to generate numeric string, because all possible digits are excluded.'
        )
      );
    });

    it('should ban all digits passed via exclude', () => {
      const actual = fakeStringNumeric(fakerCore, {
        length: 1000,
        exclude: [...'c84U1'],
      });

      expect(actual).toHaveLength(1000);
      expect(actual).toMatch(/^[0235679]{1000}$/);
    });

    it('should ban all digits passed via exclude via string', () => {
      const actual = fakeStringNumeric(fakerCore, {
        length: 1000,
        exclude: 'c84U1',
      });

      expect(actual).toHaveLength(1000);
      expect(actual).toMatch(/^[0235679]{1000}$/);
    });
  },
});
