import { describe } from 'vitest';
import { AnimalModule } from '../../../src/modules/animal/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('animal', () => {
  snapshotModuleApi({ AnimalModule });
});
