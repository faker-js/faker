import { describe, expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import ar from '../../../src/locales/ar';
import en from '../../../src/locales/en';
import { fakeVehicleVrm } from '../../../src/modules/vehicle/vrm';
import { testsFor } from '../../support/tests-for';

testsFor(fakeVehicleVrm, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random vrm', () => {
      const actual = fakeVehicleVrm(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toMatch(/^[A-HJ-PR-Y]{2}[0-9]{2}[A-HJ-PR-Z]{3}$/);
    });
  },
});

describe('ar locale', () => {
  it('should return an Egyptian-style vrm', () => {
    const fakerCore = createFakerCore({ locale: ar, seed: 42 });
    const letter = '[أبجدرسصطعفقلمنهوي]';
    const pattern = new RegExp(
      `^(?:${letter} ${letter} ${letter} [1-9]{4}|${letter} ${letter} ${letter} [1-9]{3}|${letter} ${letter} [1-9]{4})$`
    );

    for (let i = 0; i < 100; i++) {
      expect(fakeVehicleVrm(fakerCore)).toMatch(pattern);
    }
  });
});
