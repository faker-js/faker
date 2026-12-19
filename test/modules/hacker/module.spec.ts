import { describe } from 'vitest';
import { HackerModule } from '../../../src/modules/hacker/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('hacker', () => {
  snapshotModuleApi({ HackerModule });
});
