import { describe } from 'vitest';
import { FoodModule } from '../../../src/modules/food/module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('food', () => {
  snapshotModuleApi({ FoodModule });
});
