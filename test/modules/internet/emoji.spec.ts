import { expect, it } from 'vitest';
import { fakeInternetEmoji } from '../../../src/modules/internet/emoji';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetEmoji, {
  snapshots: (registry) => {
    registry.capture('noArgs').capture('with options', { types: ['nature'] });
  },
  seeded: (fakerCore) => {
    it('should return a random emoji', () => {
      const emoji = fakeInternetEmoji(fakerCore);

      expect(emoji).toBeTruthy();
      expect(emoji).toBeTypeOf('string');
      expect(emoji.length).toBeGreaterThanOrEqual(1);
    });
  },
});
