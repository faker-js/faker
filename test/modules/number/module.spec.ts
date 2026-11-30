import { describe } from 'vitest';
import { NumberModule } from '../../../src/modules/number/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('number', () => {
  snapshotModuleApi({ NumberModule });
});
