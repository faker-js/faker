import { describe } from 'vitest';
import { ImageModule } from '../../../src/modules/image/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('image', () => {
  snapshotModuleApi({ ImageModule });
});
