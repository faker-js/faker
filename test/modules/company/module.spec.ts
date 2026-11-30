import { describe } from 'vitest';
import { CompanyModule } from '../../../src/modules/company/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('company', () => {
  snapshotModuleApi({ CompanyModule });
});
