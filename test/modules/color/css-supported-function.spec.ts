import { expect, it } from 'vitest';
import { CssFunction } from '../../../src';
import { fakeColorCssSupportedFunction } from '../../../src/modules/color/css-supported-function';
import { testsFor } from '../../support/tests-for';

testsFor(fakeColorCssSupportedFunction, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random css supported color function from css functions array', () => {
      const func = fakeColorCssSupportedFunction(fakerCore);
      expect(Object.values(CssFunction)).toContain(func);
    });
  },
});
