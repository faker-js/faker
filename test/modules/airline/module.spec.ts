import { describe } from 'vitest';
import { AirlineModule } from '../../../src/modules/airline/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('airline', () => {
  snapshotModuleApi({ AirlineModule });
});
