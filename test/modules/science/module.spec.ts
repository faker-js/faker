import { describe } from 'vitest';
import { ScienceModule } from '../../../src/modules/science/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('science', () => {
  snapshotModuleApi({ ScienceModule });
});
