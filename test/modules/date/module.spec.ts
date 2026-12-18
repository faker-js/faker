import { describe } from 'vitest';
import { DateModule } from '../../../src/modules/date/module';
import { SimpleDateModule } from '../../../src/modules/date/simple-module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('date', () => {
  snapshotModuleApi({ SimpleDateModule, DateModule });
});
