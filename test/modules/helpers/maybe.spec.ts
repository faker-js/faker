import { expect, it } from 'vitest';
import { fakeHelpersMaybe } from '../../../src/modules/helpers/maybe';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHelpersMaybe, {
  snapshots: (registry) => {
    registry
      .capture('with only value', () => 'Hello World!')
      .capture('with value and probability', () => 'Hello World!', {
        probability: 0.1,
      });
  },
  seeded: (fakerCore) => {
    it('should always return the callback result when probability is 1', () => {
      const actual = fakeHelpersMaybe(fakerCore, () => 'foo', {
        probability: 1,
      });

      expect(actual).toBe('foo');
    });

    it('should never return the callback result when probability is 0', () => {
      const method: () => unknown = expect.fail;
      const actual = fakeHelpersMaybe(fakerCore, method, {
        probability: 0,
      });

      expect(actual).toBeUndefined();
    });

    it('should not mutate the input object', () => {
      const input = Object.freeze({
        probability: 0.4,
      });

      expect(() =>
        fakeHelpersMaybe(fakerCore, () => 'foo', input)
      ).not.toThrow();
    });
  },
});
