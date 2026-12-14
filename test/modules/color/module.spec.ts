import { describe } from 'vitest';
import { ColorModule } from '../../../src/modules/color/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('color', () => {
  snapshotModuleApi({ ColorModule });
});
