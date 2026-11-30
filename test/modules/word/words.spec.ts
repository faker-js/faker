import { fakeWordWords } from '../../../src/modules/word/words';
import { testsFor } from '../../support/tests-for';

testsFor(fakeWordWords, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with count = 4', 4)
      .capture('with options.count', { count: 4 })
      .capture('with options.count range', { count: { min: 18, max: 20 } });
  },
});
