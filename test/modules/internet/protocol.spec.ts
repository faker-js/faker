import { expect, it } from 'vitest';
import { fakeInternetProtocol } from '../../../src/modules/internet/protocol';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetProtocol, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a valid protocol', () => {
      const protocol = fakeInternetProtocol(fakerCore);
      expect(protocol).toBeTruthy();
      expect(protocol).toBeTypeOf('string');
      expect(protocol).toMatch(/^https?$/);
    });
  },
});
