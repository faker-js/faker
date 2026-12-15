import { describe } from 'vitest';
import { DatatypeModule } from '../../../src/modules/datatype/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('datatype', () => {
  snapshotModuleApi({ DatatypeModule });
});
