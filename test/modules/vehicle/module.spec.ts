import { describe } from 'vitest';
import { VehicleModule } from '../../../src/modules/vehicle/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('vehicle', () => {
  snapshotModuleApi({ VehicleModule });
});
