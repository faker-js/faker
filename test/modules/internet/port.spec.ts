import { isPort } from 'validator';
import { expect, it } from 'vitest';
import { fakeInternetPort } from '../../../src/modules/internet/port';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetPort, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random port number', () => {
      const port = fakeInternetPort(fakerCore);

      expect(port).toBeTypeOf('number');
      expect(port).toBeGreaterThanOrEqual(1);
      expect(port).toBeLessThanOrEqual(65535);
      expect(String(port)).toSatisfy(isPort);
    });
  },
});
