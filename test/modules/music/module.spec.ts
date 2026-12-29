import { describe } from 'vitest';
import { MusicModule } from '../../../src/modules/music/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('music', () => {
  snapshotModuleApi({ MusicModule });
});
