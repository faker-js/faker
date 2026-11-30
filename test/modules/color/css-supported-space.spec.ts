import { expect, it } from 'vitest';
import { CssSpace } from '../../../src';
import { fakeColorCssSupportedSpace } from '../../../src/modules/color/css-supported-space';
import { testsFor } from '../../support/tests-for';

testsFor(fakeColorCssSupportedSpace, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random css supported color space from css spaces array', () => {
      const space = fakeColorCssSupportedSpace(fakerCore);
      expect(Object.values(CssSpace)).toContain(space);
    });
  },
});
