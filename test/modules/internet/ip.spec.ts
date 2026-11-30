import { isIP } from 'validator';
import { expect, it } from 'vitest';
import { fakeInternetIp } from '../../../src/modules/internet/ip';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetIp, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random IPv4 or IPv6 address', () => {
      const actual = fakeInternetIp(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isIP);
    });
  },
});
