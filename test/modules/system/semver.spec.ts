import { isSemVer } from 'validator';
import { expect, it } from 'vitest';
import { fakeSystemSemver } from '../../../src/modules/system/semver';
import { testsFor } from '../../support/tests-for';

testsFor(fakeSystemSemver, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return semver', () => {
      const actual = fakeSystemSemver(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isSemVer);
    });
  },
});
