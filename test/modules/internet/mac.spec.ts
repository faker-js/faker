import { isHexadecimal, isMACAddress } from 'validator';
import { expect, it } from 'vitest';
import { fakeInternetMac } from '../../../src/modules/internet/mac';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetMac, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with separator', ':')
      .capture('with separator option', { separator: '-' });
  },
  seeded: (fakerCore) => {
    it('should return a random MAC address with 6 hexadecimal digits', () => {
      const mac = fakeInternetMac(fakerCore);

      expect(mac).toBeTruthy();
      expect(mac).toBeTypeOf('string');
      expect(mac).toHaveLength(17);
      expect(mac).toMatch(/^([a-f0-9]{2}:){5}[a-f0-9]{2}$/);
      expect(mac).toSatisfy(isMACAddress);
    });

    it('should return a random MAC address with 6 hexadecimal digits and given separator', () => {
      const mac = fakeInternetMac(fakerCore, '-');

      expect(mac).toBeTruthy();
      expect(mac).toBeTypeOf('string');
      expect(mac).toHaveLength(17);
      expect(mac).toMatch(/^([a-f0-9]{2}-){5}[a-f0-9]{2}$/);
      expect(mac).toSatisfy(isMACAddress);
    });

    it('should return a random MAC address with 6 hexadecimal digits and empty separator', () => {
      const mac = fakeInternetMac(fakerCore, '');

      expect(mac).toBeTruthy();
      expect(mac).toBeTypeOf('string');
      expect(mac).toSatisfy(isHexadecimal);
      expect(mac).toHaveLength(12);
      // It's not a valid MAC address
    });

    it.each(['!', '&', '%', '?', '$'])(
      "uses the default (':') if we provide an unacceptable separator ('%s')",
      (separator) => {
        const mac = fakeInternetMac(fakerCore, separator);

        expect(mac).toBeTruthy();
        expect(mac).toBeTypeOf('string');
        expect(mac).toHaveLength(17);
        expect(mac).toMatch(/^([a-f0-9]{2}:){5}[a-f0-9]{2}$/);
        expect(mac).toSatisfy(isMACAddress);
      }
    );
  },
});
