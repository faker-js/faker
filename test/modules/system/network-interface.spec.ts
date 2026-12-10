import { expect, it } from 'vitest';
import { fakeSystemNetworkInterface } from '../../../src/modules/system/network-interface';
import { testsFor } from '../../support/tests-for';

testsFor(fakeSystemNetworkInterface, {
  seeded: (fakerCore) => {
    it('should return network interface', () => {
      const networkInterface = fakeSystemNetworkInterface(fakerCore);

      expect(
        networkInterface,
        `generated network interface should be valid network interface.`
      ).toMatch(
        /^(?:en|wl|ww)(?:o\d|s\d(?:f\d)?(?:d\d)?|x[a-f\d]{12}|(?:P\d)?p\ds\d(?:f\d)?(?:d\d)?)$/
      );
    });

    it('should return a network interface with a given type', () => {
      const networkInterface = fakeSystemNetworkInterface(fakerCore, {
        interfaceType: 'wl',
      });

      expect(
        networkInterface,
        `generated network interface should be valid network interface.`
      ).toMatch(
        /^wl(?:o\d|s\d(?:f\d)?(?:d\d)?|x[a-f\d]{12}|(?:P\d)?p\ds\d(?:f\d)?(?:d\d)?)$/
      );
    });

    it('should return a network interface with an index schema', () => {
      const networkInterface = fakeSystemNetworkInterface(fakerCore, {
        interfaceSchema: 'index',
      });

      expect(
        networkInterface,
        `generated network interface should be valid network interface.`
      ).toMatch(/^(?:en|wl|ww)o\d$/);
    });

    it('should return a network interface with a slot schema', () => {
      const networkInterface = fakeSystemNetworkInterface(fakerCore, {
        interfaceSchema: 'slot',
      });

      expect(
        networkInterface,
        `generated network interface should be valid network interface.`
      ).toMatch(/^(?:en|wl|ww)s\d(?:f\d)?(?:d\d)?$/);
    });

    it('should return a network interface with a mac schema', () => {
      const networkInterface = fakeSystemNetworkInterface(fakerCore, {
        interfaceSchema: 'mac',
      });

      expect(
        networkInterface,
        `generated network interface should be valid network interface.`
      ).toMatch(/^(?:en|wl|ww)x[a-f\d]{12}$/);
    });

    it('should return a network interface with a pci schema', () => {
      const networkInterface = fakeSystemNetworkInterface(fakerCore, {
        interfaceSchema: 'pci',
      });

      expect(
        networkInterface,
        `generated network interface should be valid network interface.`
      ).toMatch(/^(?:en|wl|ww)(?:P\d)?p\ds\d(?:f\d)?(?:d\d)?$/);
    });

    it('should return a network interface with a given type and schema', () => {
      const networkInterface = fakeSystemNetworkInterface(fakerCore, {
        interfaceType: 'en',
        interfaceSchema: 'mac',
      });

      expect(
        networkInterface,
        `generated network interface should be valid network interface.`
      ).toMatch(/^enx[a-f\d]{12}$/);
    });
  },
});
