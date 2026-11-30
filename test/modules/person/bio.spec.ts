import { fakePersonBio } from '../../../src/modules/person/bio';
import { testsFor } from '../../support/tests-for';

testsFor(fakePersonBio, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
});
