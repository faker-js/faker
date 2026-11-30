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
});
