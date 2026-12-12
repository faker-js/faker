import { describe } from 'vitest';
import { InternetModule } from '../../../src/modules/internet/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('internet', () => {
  snapshotModuleApi({ InternetModule });
});
