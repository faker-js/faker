import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakePersonZodiacSign } from '../../../src/modules/person/zodiac-sign';
import { testsFor } from '../../support/tests-for';

testsFor(fakePersonZodiacSign, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('returns a random zodiac sign', () => {
      const actual = fakePersonZodiacSign(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual.length).toBeGreaterThan(0);
      expect(fakerCore.locale.person.western_zodiac_sign).toContain(actual);
    });
  },
});
