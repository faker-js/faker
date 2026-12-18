import { expect, it } from 'vitest';
import base from '../../../src/locales/base';
import { fakeInternetUserAgent } from '../../../src/modules/internet/user-agent';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetUserAgent, {
  fakerOptions: { locale: base },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a valid user-agent', () => {
      const actual = fakeInternetUserAgent(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual.length).toBeGreaterThanOrEqual(1);
      expect(actual).includes('/');
    });
  },
});
