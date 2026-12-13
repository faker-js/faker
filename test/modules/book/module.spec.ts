import { describe } from 'vitest';
import { BookModule } from '../../../src/modules/book/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('book', () => {
  snapshotModuleApi({ BookModule });
});
