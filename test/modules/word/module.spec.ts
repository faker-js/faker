import { describe } from 'vitest';
import { WordModule } from '../../../src/modules/word/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('word', () => {
  snapshotModuleApi({ WordModule });
});
