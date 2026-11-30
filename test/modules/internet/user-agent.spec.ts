import { expect, it } from 'vitest';
import { fakeInternetUserAgent } from '../../../src/modules/internet/user-agent';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetUserAgent, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a valid user-agent', () => {
      const ua = fakeInternetUserAgent(fakerCore);

      expect(ua).toBeTruthy();
      expect(ua).toBeTypeOf('string');
      expect(ua.length).toBeGreaterThanOrEqual(1);
      expect(ua).includes('/');
    });
  },
});
