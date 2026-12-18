import { describe } from 'vitest';
import { PhoneModule } from '../../../src/modules/phone/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('phone', () => {
  snapshotModuleApi({ PhoneModule });
});
