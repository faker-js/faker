import { describe } from 'vitest';
import { faker } from '../../../src';
import { SystemModule } from '../../../src/modules/system/module';
import { seededTests } from '../../support/seeded-runs';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('system', () => {
  snapshotModuleApi({ SystemModule });

  seededTests(faker, 'system', (t) => {
    t.describe('networkInterface', (t) => {
      t.it('noArgs');
      for (const interfaceSchema of [
        undefined,
        'index',
        'slot',
        'mac',
        'pci',
      ] as const) {
        for (const interfaceType of [undefined, 'en', 'wl', 'ww'] as const) {
          t.it(`with ${JSON.stringify({ interfaceType, interfaceSchema })}`, {
            interfaceType,
            interfaceSchema,
          });
        }
      }
    });
  });
});
