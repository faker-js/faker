import { describe } from 'vitest';
import { LoremModule } from '../../../src/modules/lorem/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('lorem', () => {
  snapshotModuleApi({ LoremModule });
});
