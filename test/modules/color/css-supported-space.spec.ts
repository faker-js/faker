import { expect, it } from 'vitest';
import {
  CssSpace,
  fakeColorCssSupportedSpace,
} from '../../../src/modules/color/css-supported-space';
import { testsFor } from '../../support/tests-for';

testsFor(fakeColorCssSupportedSpace, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random css supported color space from css spaces array', () => {
      const actual = fakeColorCssSupportedSpace(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(Object.values(CssSpace)).toContain(actual);
    });
  },
});
