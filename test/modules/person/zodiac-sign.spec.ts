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
      const sign = fakePersonZodiacSign(fakerCore);

      expect(sign).toBeTypeOf('string');
      expect(sign.length).toBeGreaterThan(0);

      expect(fakerCore.locale.person.western_zodiac_sign).toContain(sign);
    });
  },
});
