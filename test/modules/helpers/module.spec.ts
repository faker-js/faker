import { describe } from 'vitest';
import { HelpersModule } from '../../../src/modules/helpers/module';
import { SimpleHelpersModule } from '../../../src/modules/helpers/simple-module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('helpers', () => {
  snapshotModuleApi({ SimpleHelpersModule, HelpersModule });
});
