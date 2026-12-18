import { expect, it } from 'vitest';
import { FakerError } from '../../../src/errors/faker-error';
import { fakeHelpersObjectKey } from '../../../src/modules/helpers/object-key';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHelpersObjectKey, {
  snapshots: (registry) => {
    registry.capture('simple', { a: 1, b: 2, c: 3 });
  },
  seeded: (fakerCore) => {
    it('should return a random key', () => {
      const testObject = {
        hello: 'to',
        you: 'my',
        friend: '!',
      };
      const actual = fakeHelpersObjectKey(fakerCore, testObject);

      expect(Object.keys(testObject)).toContain(actual);
    });

    it('should throw if given object is empty', () => {
      expect(() => fakeHelpersObjectKey(fakerCore, {})).toThrow(
        new FakerError('Cannot get value from empty dataset.')
      );
    });
  },
});
