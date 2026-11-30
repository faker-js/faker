import { fakeStringSymbol } from '../../../src/modules/string/symbol';
import { testsFor } from '../../support/tests-for';

testsFor(fakeStringSymbol, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .captureRepeated('with length parameter', 5, 5)
      .capture('with length range', { min: 10, max: 20 });
  },
});
