import { expect, it } from 'vitest';
import { fakeInternetProtocol } from '../../../src/modules/internet/protocol';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetProtocol, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a valid protocol', () => {
      const actual = fakeInternetProtocol(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toMatch(/^https?$/);
    });
  },
});
