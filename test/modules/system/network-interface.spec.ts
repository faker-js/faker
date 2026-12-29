import { expect, it } from 'vitest';
import { fakeSystemNetworkInterface } from '../../../src/modules/system/network-interface';
import { testsFor } from '../../support/tests-for';

testsFor(fakeSystemNetworkInterface, {
  snapshots: (registry) => {
    registry.capture('noArgs');
    for (const interfaceSchema of [
      undefined,
      'index',
      'slot',
      'mac',
      'pci',
    ] as const) {
      for (const interfaceType of [undefined, 'en', 'wl', 'ww'] as const) {
        registry.capture(
          `with ${JSON.stringify({ interfaceType, interfaceSchema })}`,
          {
            interfaceType,
            interfaceSchema,
          }
        );
      }
    }
  },
  seeded: (fakerCore) => {
    it('should return network interface', () => {
      const actual = fakeSystemNetworkInterface(fakerCore);

      expect(
        actual,
        `generated network interface should be valid network interface.`
      ).toMatch(
        /^(?:en|wl|ww)(?:o\d|s\d(?:f\d)?(?:d\d)?|x[a-f\d]{12}|(?:P\d)?p\ds\d(?:f\d)?(?:d\d)?)$/
      );
    });

    it('should return a network interface with a given type', () => {
      const actual = fakeSystemNetworkInterface(fakerCore, {
        interfaceType: 'wl',
      });

      expect(
        actual,
        `generated network interface should be valid network interface.`
      ).toMatch(
        /^wl(?:o\d|s\d(?:f\d)?(?:d\d)?|x[a-f\d]{12}|(?:P\d)?p\ds\d(?:f\d)?(?:d\d)?)$/
      );
    });

    it('should return a network interface with an index schema', () => {
      const actual = fakeSystemNetworkInterface(fakerCore, {
        interfaceSchema: 'index',
      });

      expect(
        actual,
        `generated network interface should be valid network interface.`
      ).toMatch(/^(?:en|wl|ww)o\d$/);
    });

    it('should return a network interface with a slot schema', () => {
      const actual = fakeSystemNetworkInterface(fakerCore, {
        interfaceSchema: 'slot',
      });

      expect(
        actual,
        `generated network interface should be valid network interface.`
      ).toMatch(/^(?:en|wl|ww)s\d(?:f\d)?(?:d\d)?$/);
    });

    it('should return a network interface with a mac schema', () => {
      const actual = fakeSystemNetworkInterface(fakerCore, {
        interfaceSchema: 'mac',
      });

      expect(
        actual,
        `generated network interface should be valid network interface.`
      ).toMatch(/^(?:en|wl|ww)x[a-f\d]{12}$/);
    });

    it('should return a network interface with a pci schema', () => {
      const actual = fakeSystemNetworkInterface(fakerCore, {
        interfaceSchema: 'pci',
      });

      expect(
        actual,
        `generated network interface should be valid network interface.`
      ).toMatch(/^(?:en|wl|ww)(?:P\d)?p\ds\d(?:f\d)?(?:d\d)?$/);
    });

    it('should return a network interface with a given type and schema', () => {
      const actual = fakeSystemNetworkInterface(fakerCore, {
        interfaceType: 'en',
        interfaceSchema: 'mac',
      });

      expect(
        actual,
        `generated network interface should be valid network interface.`
      ).toMatch(/^enx[a-f\d]{12}$/);
    });
  },
});
