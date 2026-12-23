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
      const actual = fakeInternetPort(fakerCore);

      expect(actual).toBeTypeOf('number');
      expect(actual).toBeGreaterThanOrEqual(1);
      expect(actual).toBeLessThanOrEqual(65535);
      expect(String(actual)).toSatisfy(isPort);
    });
  },
});
