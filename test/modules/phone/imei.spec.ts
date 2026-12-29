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
      const actual = fakePhoneImei(fakerCore);

      expect(actual).toBeTypeOf('string');
    });

    it('should have a length of 18', () => {
      const actual = fakePhoneImei(fakerCore);

      expect(actual).toHaveLength(18);
    });

    it('should be Luhn-valid', () => {
      const actual = fakePhoneImei(fakerCore);

      expect(actual).toSatisfy(luhnCheck);
    });
  },
});
