import { fakeFoodDescription } from '../../../src/modules/food/description';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFoodDescription, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
});
