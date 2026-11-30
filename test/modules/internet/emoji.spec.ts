import { expect, it } from 'vitest';
import base from '../../../src/locales/base';
import { fakeInternetEmoji } from '../../../src/modules/internet/emoji';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetEmoji, {
  fakerOptions: { locale: base },
  snapshots: (registry) => {
    registry.capture('noArgs').capture('with options', { types: ['nature'] });
  },
  seeded: (fakerCore) => {
    it('should return a random emoji', () => {
      const actual = fakeInternetEmoji(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual.length).toBeGreaterThanOrEqual(1);
    });
  },
});
