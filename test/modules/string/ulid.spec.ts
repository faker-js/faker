import isULID from 'validator/lib/isULID';
import { expect, it } from 'vitest';
import { FakerError } from '../../../src';
import { fakeStringUlid } from '../../../src/modules/string/ulid';
import { testsFor } from '../../support/tests-for';

testsFor(fakeStringUlid, {
  seeded: (fakerCore) => {
    it.each(['invalid', Number.NaN, new Date(Number.NaN)] as const)(
      'should reject invalid refDates %s',
      (refDate) => {
        expect(() => fakeStringUlid(fakerCore, { refDate })).toThrow(
          new FakerError(`Invalid refDate date: ${refDate.toString()}`)
        );
      }
    );

    it.each([
      '1969-12-31T23:59:59.999Z',
      '1900-01-01T00:00:00.000Z',
      '+010889-08-02T05:31:50.656Z',
      '+275760-09-13T00:00:00.000Z',
    ])('should reject the unencodable refDate %s', (refDate) => {
      expect(() => fakeStringUlid(fakerCore, { refDate })).toThrow(
        new FakerError(
          `Unable to generate ULID: the refDate must be between 1970-01-01T00:00:00.000Z and +010889-08-02T05:31:50.655Z, but was ${refDate}.`
        )
      );
    });

    it.each([
      '2021-02-21T17:09:15.711Z',
      '1970-01-01T00:00:00.000Z',
      '+010889-08-02T05:31:50.655Z',
    ])('generates a valid ULID for the refDate %s', (refDate) => {
      const ulid = fakeStringUlid(fakerCore, { refDate });
      const regex = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;
      expect(ulid).toMatch(regex);
      expect(ulid).toSatisfy(isULID);
    });

    it('generates a valid ULID', () => {
      const ulid = fakeStringUlid(fakerCore);
      const regex = /^[0-7][0-9A-HJKMNP-TV-Z]{25}$/;
      expect(ulid).toMatch(regex);
      expect(ulid).toSatisfy(isULID);
    });
  },
});
