import { describe } from 'vitest';
import { DatabaseModule } from '../../../src/modules/database/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('database', () => {
  snapshotModuleApi({ DatabaseModule });
});
