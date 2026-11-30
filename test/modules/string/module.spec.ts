import { describe } from 'vitest';
import { StringModule } from '../../../src/modules/string/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('string', () => {
  snapshotModuleApi({ StringModule });
});
