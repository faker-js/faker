import { describe } from 'vitest';
import { SystemModule } from '../../../src/modules/system/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('system', () => {
  snapshotModuleApi({ SystemModule });
});
