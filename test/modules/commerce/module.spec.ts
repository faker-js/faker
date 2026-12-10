import { describe } from 'vitest';
import { CommerceModule } from '../../../src/modules/commerce/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('commerce', () => {
  snapshotModuleApi({ CommerceModule });
});
