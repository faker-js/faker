import { fakeInternetJwtAlgorithm } from '../../../src/modules/internet/jwt-algorithm';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetJwtAlgorithm, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
});
