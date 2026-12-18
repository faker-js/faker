import { describe } from 'vitest';
import { FinanceModule } from '../../../src/modules/finance/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('finance', () => {
  snapshotModuleApi({ FinanceModule });
});
