import { describe } from 'vitest';
import { GitModule } from '../../../src/modules/git/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('git', () => {
  snapshotModuleApi({ GitModule });
});
