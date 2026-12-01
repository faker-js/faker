import { describe } from 'vitest';
import { MedicalModule } from '../../../src/modules/medical/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('medical', () => {
  snapshotModuleApi({ MedicalModule });
});
