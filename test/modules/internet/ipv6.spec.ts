import { BlockList, isIPv6 } from 'node:net';
import { isIP } from 'validator';
import { expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { FakerError } from '../../../src/errors/faker-error';
import {
  IPv6Network,
  fakeInternetIpv6,
} from '../../../src/modules/internet/ipv6';
import { MERSENNE_MAX_VALUE } from '../../support/mersenne-values';
import { createFixedValueRandomizer } from '../../support/randomizers';
import { testsFor } from '../../support/tests-for';

testsFor(fakeInternetIpv6, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with cidrBlock', { cidrBlock: '2001:db8:1234:5678::/53' })
      .capture('with dotted-decimal IPv4', {
        cidrBlock: '::ffff:192.0.2.128/120',
      })
      .capture('with network', { network: IPv6Network.LinkLocal })
      .capture('with cidrBlock overriding network', {
        cidrBlock: '2001:db8::/32',
        network: IPv6Network.Loopback,
      });
  },
  seeded: (fakerCore) => {
    it.each(Array.from({ length: 129 }, (_, index) => index))(
      'should keep generated addresses inside a /%i subnet',
      (prefix) => {
        const address = 'a5a5:5a5a:abcd:1234:fedc:5678:9abc:ffff';
        const subnet = new BlockList();
        subnet.addSubnet(address, prefix, 'ipv6');
        const addresses = Array.from({ length: 10 }, () =>
          fakeInternetIpv6(fakerCore, { cidrBlock: `${address}/${prefix}` })
        );

        for (const generated of addresses) {
          expect(isIPv6(generated)).toBe(true);
          expect(generated).toMatch(/^(?:[\da-f]{4}:){7}[\da-f]{4}$/);
          expect(subnet.check(generated, 'ipv6')).toBe(true);
        }
      }
    );

    it.each([
      ['::', '0000:0000:0000:0000:0000:0000:0000:0000'],
      ['::1', '0000:0000:0000:0000:0000:0000:0000:0001'],
      ['1::', '0001:0000:0000:0000:0000:0000:0000:0000'],
      ['1:2:3:4:5:6:7::', '0001:0002:0003:0004:0005:0006:0007:0000'],
      ['::1:2:3:4:5:6:7', '0000:0001:0002:0003:0004:0005:0006:0007'],
      ['1:2:3::4:5:6:7', '0001:0002:0003:0000:0004:0005:0006:0007'],
      ['2001:DB8::AbCd', '2001:0db8:0000:0000:0000:0000:0000:abcd'],
      ['1:2:3:4:5:6:7:8', '0001:0002:0003:0004:0005:0006:0007:0008'],
      ['::ffff:192.0.2.128', '0000:0000:0000:0000:0000:ffff:c000:0280'],
      ['::192.0.2.1', '0000:0000:0000:0000:0000:0000:c000:0201'],
      ['1:2:3:4:5:6:192.0.2.1', '0001:0002:0003:0004:0005:0006:c000:0201'],
      [
        'ffff:ffff:ffff:ffff:ffff:ffff:255.255.255.255',
        'ffff:ffff:ffff:ffff:ffff:ffff:ffff:ffff',
      ],
    ])('should normalize %s for a /128 subnet', (address, expected) => {
      const actual = fakeInternetIpv6(fakerCore, {
        cidrBlock: `${address}/128`,
      });

      expect(actual).toBe(expected);
    });

    it.each(['invalid', 'toString'] as unknown as IPv6Network[])(
      'should reject the unknown network %s with a helpful error',
      (network) => {
        expect(() => fakeInternetIpv6(fakerCore, { network })).toThrow(
          new FakerError(
            `Invalid network provided: ${network}. Must be one of: any, loopback, unique-local, link-local, multicast, documentation.`
          )
        );
      }
    );

    it.each([
      'documentation',
      'invalid',
      'toString',
    ] as unknown as IPv6Network[])(
      'should let an explicit CIDR block override the network %s',
      (network) => {
        expect(
          fakeInternetIpv6(fakerCore, {
            network,
            cidrBlock: '::1/128',
          })
        ).toBe('0000:0000:0000:0000:0000:0000:0000:0001');
      }
    );

    it.each([
      [0, '2001:0db8:1234:5800:0000:0000:0000:0000'],
      [MERSENNE_MAX_VALUE, '2001:0db8:1234:5fff:ffff:ffff:ffff:ffff'],
    ])(
      'should include the subnet endpoint for random value %s',
      (value, expected) => {
        const core = createFakerCore({
          randomizer: createFixedValueRandomizer(value),
        });
        expect(
          fakeInternetIpv6(core, { cidrBlock: '2001:db8:1234:5abc::/53' })
        ).toBe(expected);
      }
    );

    it.each([
      '',
      '/64',
      '::',
      '::/',
      '::/-1',
      '::/129',
      '::/999',
      '::/0640',
      '::/6.4',
      '::/+64',
      '::/0x40',
      '::/1e2',
      '::/64/0',
      '::/64 ',
      '::/64\n',
      '::/ 64',
      ' ::/64',
      '::\n/64',
      '[::1]/128',
      'fe80::1%eth0/64',
      '192.0.2.1/24',
      '1:2:3:4:5:6:7/64',
      '1:2:3:4:5:6:7:8:9/64',
      '1:2:3:4:5:6:7:8::/64',
      '::1:2:3:4:5:6:7:8/64',
      '1::2::3/64',
      '1:::2/64',
      ':1:2:3:4:5:6:7/64',
      '1:2:3:4:5:6:7:/64',
      '2001:db8:10000::/64',
      '2001:db8:gggg::/64',
      '::ffff:256.0.2.1/120',
      '::ffff:192.00.2.1/120',
      '::ffff:192.0.2/120',
      '::ffff:192.0.2.1.2/120',
      '::ffff:192..2.1/120',
      '::ffff:192.0.2.1::/120',
      '1:2:3:4:5:192.0.2.1/120',
      '1:2:3:4:5:6::192.0.2.1/120',
      '::ffff:192.0.2.1:abcd/120',
    ])('should reject malformed CIDR %j', (cidrBlock) => {
      expect(() => fakeInternetIpv6(fakerCore, { cidrBlock })).toThrow(
        new FakerError(
          `Invalid CIDR block provided: ${cidrBlock}. Must contain an IPv6 address and a prefix length between 0 and 128.`
        )
      );
    });

    it('should return a random IPv6 address with eight parts', () => {
      const ipv6 = fakeInternetIpv6(fakerCore);

      expect(ipv6).toBeTruthy();
      expect(ipv6).toBeTypeOf('string');
      expect(ipv6).toSatisfy((value: string) => isIP(value, 6));

      const parts = ipv6.split(':');

      expect(parts).toHaveLength(8);
    });
  },
  manual: () => {
    it.each([
      ['2001:db8:1234:ffff::/48', '2001:db8:1234::/48'],
      ['2001:db8:1234:5fff:ffff:ffff:ffff:ffff/53', '2001:db8:1234:5800::/53'],
      ['::ffff:192.0.2.255/120', '0:0:0:0:0:ffff:c000:200/120'],
      ['ffff:ffff:ffff:ffff:ffff:ffff:ffff:ffff/0', '::/0'],
    ])('should ignore host bits in %s', (cidrBlock, normalized) => {
      const fakerCore1 = createFakerCore({ seed: 1337 });
      const actual = fakeInternetIpv6(fakerCore1, { cidrBlock });

      const fakerCore2 = createFakerCore({ seed: 1337 });
      const expected = fakeInternetIpv6(fakerCore2, { cidrBlock: normalized });

      expect(actual).toBe(expected);
    });

    it.each([
      [IPv6Network.Any, '::', 0],
      [IPv6Network.Loopback, '::1', 128],
      [IPv6Network.UniqueLocal, 'fd00::', 8],
      [IPv6Network.LinkLocal, 'fe80::', 64],
      [IPv6Network.Multicast, 'ff00::', 8],
      [IPv6Network.Documentation, '2001:db8::', 32],
    ] as const)(
      'should generate addresses in the %s network',
      (network, address, prefix) => {
        const subnet = new BlockList();
        subnet.addSubnet(address, prefix, 'ipv6');

        const fakerCore1 = createFakerCore({ seed: 1337 });
        const actual = fakeInternetIpv6(fakerCore1, { network });

        expect(subnet.check(actual, 'ipv6')).toBe(true);

        const fakerCore2 = createFakerCore({ seed: 1337 });
        const expected = fakeInternetIpv6(fakerCore2, {
          cidrBlock: `${address}/${prefix}`,
        });

        expect(actual).toBe(expected);
      }
    );
  },
});
