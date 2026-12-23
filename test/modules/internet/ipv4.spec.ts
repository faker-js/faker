import { isIP } from 'validator';
import { expect, it } from 'vitest';
import { FakerError } from '../../../src/errors/faker-error';
import { IPv4Network } from '../../../src/modules/internet';
import { fakeInternetIpv4 } from '../../../src/modules/internet/ipv4';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetIpv4, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with cidrBlock', { cidrBlock: '192.168.13.37/24' })
      .capture('with network', { network: IPv4Network.Multicast });
  },
  seeded: (fakerCore) => {
    it('should return a random IPv4 with four parts', () => {
      const actual = fakeInternetIpv4(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy((value: string) => isIP(value, 4));

      const parts = actual.split('.');

      expect(parts).toHaveLength(4);

      for (const part of parts) {
        expect(part).toMatch(/^\d+$/);
        expect(+part).toBeGreaterThanOrEqual(0);
        expect(+part).toBeLessThanOrEqual(255);
      }
    });

    it('should return a random IPv4 for a given CIDR block', () => {
      const actual = fakeInternetIpv4(fakerCore, {
        cidrBlock: '192.168.42.255/24',
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy((value: string) => isIP(value, 4));
      expect(actual).toMatch(/^192\.168\.42\.\d{1,3}$/);
    });

    it('should return a random IPv4 for a given CIDR block non-8ish network mask', () => {
      const actual = fakeInternetIpv4(fakerCore, {
        cidrBlock: '192.168.0.255/20',
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy((value: string) => isIP(value, 4));

      const [first, second, third, fourth] = actual.split('.').map(Number);

      expect(first).toBe(192);
      expect(second).toBe(168);
      expect(third).toBeGreaterThanOrEqual(0);
      expect(third).toBeLessThanOrEqual(15);
      expect(fourth).toBeGreaterThanOrEqual(0);
      expect(fourth).toBeLessThanOrEqual(255);
    });

    it('should return the input IPv4 for a /32 CIDR block', () => {
      const actual = fakeInternetIpv4(fakerCore, {
        cidrBlock: '192.168.0.255/32',
      });

      expect(actual).toBe('192.168.0.255');
    });

    it.each([
      '',
      '...',
      '.../',
      '.0.0.0/0',
      '0..0.0/0',
      '0.0..0/0',
      '0.0.0./0',
      '0.0.0.0/',
      'a.0.0.0/0',
      '0.b.0.0/0',
      '0.0.c.0/0',
      '0.0.0.d/0',
      '0.0.0.0/e',
    ])(
      'should throw an error if not following the x.x.x.x/y format',
      (cidrBlock) => {
        expect(() =>
          fakeInternetIpv4(fakerCore, {
            cidrBlock,
          })
        ).toThrow(
          new FakerError(
            `Invalid CIDR block provided: ${cidrBlock}. Must be in the format x.x.x.x/y.`
          )
        );
      }
    );

    it('should throw an error for CIDR prefix lengths above 32', () => {
      const cidrBlock = '192.168.0.0/33';

      expect(() =>
        fakeInternetIpv4(fakerCore, {
          cidrBlock,
        })
      ).toThrow(
        new FakerError(
          `Invalid CIDR block provided: ${cidrBlock}. Prefix length must be between 0 and 32.`
        )
      );
    });

    it('should throw an error for CIDR blocks with octets above 255', () => {
      const cidrBlock = '192.168.0.256/24';

      expect(() =>
        fakeInternetIpv4(fakerCore, {
          cidrBlock,
        })
      ).toThrow(
        new FakerError(
          `Invalid CIDR block provided: ${cidrBlock}. Each octet must be between 0 and 255.`
        )
      );
    });

    it.each([
      [IPv4Network.Any, /^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/],
      [IPv4Network.Loopback, /^127\.\d{1,3}\.\d{1,3}\.\d{1,3}$/],
      [IPv4Network.PrivateA, /^10\.\d{1,3}\.\d{1,3}\.\d{1,3}$/],
      [IPv4Network.PrivateB, /^172\.(1[6-9]|2[0-9]|3[0-1])\.\d{1,3}\.\d{1,3}$/],
      [IPv4Network.PrivateC, /^192\.168\.\d{1,3}\.\d{1,3}$/],
      [IPv4Network.TestNet1, /^192\.0\.2\.\d{1,3}$/],
      [IPv4Network.TestNet2, /^198\.51\.100\.\d{1,3}$/],
      [IPv4Network.TestNet3, /^203\.0\.113\.\d{1,3}$/],
      [IPv4Network.LinkLocal, /^169\.254\.\d{1,3}\.\d{1,3}$/],
      [IPv4Network.Multicast, /^2(2[4-9]|3[0-9])\.\d{1,3}\.\d{1,3}\.\d{1,3}$/],
    ] as const)(
      'should return a random IPv4 for %s network',
      (network, regex) => {
        const actual = fakeInternetIpv4(fakerCore, { network });

        expect(actual).toBeTruthy();
        expect(actual).toBeTypeOf('string');
        expect(actual).toSatisfy((value: string) => isIP(value, 4));
        expect(actual).toMatch(regex);
      }
    );
  },
});
