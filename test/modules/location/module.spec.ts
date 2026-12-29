import { describe } from 'vitest';
import { LocationModule } from '../../../src/modules/location/module';
import { SimpleLocationModule } from '../../../src/modules/location/simple-module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('location', () => {
  snapshotModuleApi({ SimpleLocationModule, LocationModule });
});
