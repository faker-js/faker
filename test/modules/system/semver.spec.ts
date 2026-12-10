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
      expect(
        fakeSystemSemver(fakerCore),
        `generated semver, first number should be between 0 and 9.`
      ).toSatisfy(isSemVer);
    });
  },
});
