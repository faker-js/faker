import { fakeSystemFileType } from '../../../src/modules/system/file-type';
import { testsFor } from '../../support/tests-for';

testsFor(fakeSystemFileType, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
});
