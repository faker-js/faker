import { expect, it } from 'vitest';
import { FakerError } from '../../../src/errors/faker-error';
import { fakeHelpersObjectValue } from '../../../src/modules/helpers/object-value';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHelpersObjectValue, {
  snapshots: (registry) => {
    registry.capture('simple', { a: 1, b: 2, c: 3 });
  },
  seeded: (fakerCore) => {
    it('should return a random value', () => {
      const testObject = {
        hello: 'to',
        you: 'my',
        friend: '!',
      };
      const actual = fakeHelpersObjectValue(fakerCore, testObject);

      expect(Object.values(testObject)).toContain(actual);
    });

    it('should throw if given object is empty', () => {
      expect(() => fakeHelpersObjectValue(fakerCore, {})).toThrow(
        new FakerError('Cannot get value from empty dataset.')
      );
    });
  },
});
