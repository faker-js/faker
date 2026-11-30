import { expect, it } from 'vitest';
import { luhnCheck } from '../../../src/modules/helpers/_luhn-check';
import { fakePhoneImei } from '../../../src/modules/phone/imei';
import { testsFor } from '../../support/tests-for';

testsFor(fakePhoneImei, {
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a string', () => {
      const imei = fakePhoneImei(fakerCore);
      expect(imei).toBeTypeOf('string');
    });

    it('should have a length of 18', () => {
      const imei = fakePhoneImei(fakerCore);
      expect(imei).toHaveLength(18);
    });

    it('should be Luhn-valid', () => {
      const imei = fakePhoneImei(fakerCore);
      expect(imei).toSatisfy(luhnCheck);
    });
  },
});
