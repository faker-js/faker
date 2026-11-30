import { describe } from 'vitest';
import { PersonModule } from '../../../src/modules/person/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('person', () => {
  snapshotModuleApi({ PersonModule });
});
