import { expect, it } from 'vitest';
import { FakerError } from '../../../src/errors/faker-error';
import { fakeHelpersObjectEntry } from '../../../src/modules/helpers/object-entry';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHelpersObjectEntry, {
  snapshots: (registry) => {
    registry.capture('simple', { a: 1, b: 2, c: 3 });
  },
  seeded: (fakerCore) => {
    it('should return a random key, value pair', () => {
      const testObject = {
        hello: 'to',
        you: 'my',
        friend: '!',
      };
      const [key, value] = fakeHelpersObjectEntry(fakerCore, testObject);

      expect(Object.keys(testObject)).toContain(key);
      expect(Object.values(testObject)).toContain(value);
      expect(testObject[key]).toEqual(value);
    });

    it('should throw if given object is empty', () => {
      expect(() => fakeHelpersObjectEntry(fakerCore, {})).toThrow(
        new FakerError('Cannot get value from empty dataset.')
      );
    });
  },
});
