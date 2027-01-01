import { expect, it } from 'vitest';
import {
  BitcoinAddressFamily,
  BitcoinNetwork,
  fakeFinanceBitcoinAddress,
} from '../../../src/modules/finance/bitcoin-address';
import { testsFor } from '../../support/tests-for';

const m_legacy = /^1[A-HJ-NP-Za-km-z1-9]{25,39}$/;
const t_legacy = /^m[A-HJ-NP-Za-km-z1-9]{25,39}$/;
const m_segwit = /^3[A-HJ-NP-Za-km-z1-9]{25,39}$/;
const t_segwit = /^2[A-HJ-NP-Za-km-z1-9]{25,39}$/;
const m_bech32 = /^bc1q[ac-hj-np-z02-9]{38,38}$/;
const t_bech32 = /^tb1q[ac-hj-np-z02-9]{38,38}$/;
const m_taproot = /^bc1p[ac-hj-np-z02-9]{58,58}$/;
const t_taproot = /^tb1p[ac-hj-np-z02-9]{58,58}$/;

const isBtcAddress = (address: string) =>
  [
    m_legacy,
    t_legacy,
    m_segwit,
    t_segwit,
    m_bech32,
    t_bech32,
    m_taproot,
    t_taproot,
  ].some((r) => r.test(address));

testsFor(fakeFinanceBitcoinAddress, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with type option', { type: BitcoinAddressFamily.Legacy })
      .capture('with type and network option', {
        type: BitcoinAddressFamily.Legacy,
        network: BitcoinNetwork.Mainnet,
      });
  },
  seeded: (fakerCore) => {
    it('should return a valid bitcoin address', () => {
      const actual = fakeFinanceBitcoinAddress(fakerCore);

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isBtcAddress);
    });

    it.each([
      [BitcoinAddressFamily.Legacy, m_legacy],
      [BitcoinAddressFamily.Segwit, m_segwit],
      [BitcoinAddressFamily.Bech32, m_bech32],
      [BitcoinAddressFamily.Taproot, m_taproot],
    ] as const)('should handle the type = $type argument', (type, regex) => {
      const actual = fakeFinanceBitcoinAddress(fakerCore, {
        type,
      });

      expect(actual).toBeTruthy();
      expect(actual).toBeTypeOf('string');
      expect(actual).toSatisfy(isBtcAddress);
      expect(actual).toMatch(regex);
    });

    it.each([
      [BitcoinNetwork.Mainnet, [m_legacy, m_segwit, m_bech32, m_taproot]],
      [BitcoinNetwork.Testnet, [t_legacy, t_segwit, t_bech32, t_taproot]],
    ] as const)(
      'should handle the network = $network argument',
      (network, regexes) => {
        const actual = fakeFinanceBitcoinAddress(fakerCore, {
          network,
        });

        expect(actual).toBeTruthy();
        expect(actual).toBeTypeOf('string');
        expect(actual).toSatisfy(isBtcAddress);
        expect(actual).toSatisfy((v: string) => regexes.some((r) => r.test(v)));
      }
    );

    it.each([
      [BitcoinAddressFamily.Legacy, BitcoinNetwork.Mainnet, m_legacy],
      [BitcoinAddressFamily.Legacy, BitcoinNetwork.Testnet, t_legacy],
      [BitcoinAddressFamily.Segwit, BitcoinNetwork.Mainnet, m_segwit],
      [BitcoinAddressFamily.Segwit, BitcoinNetwork.Testnet, t_segwit],
      [BitcoinAddressFamily.Bech32, BitcoinNetwork.Mainnet, m_bech32],
      [BitcoinAddressFamily.Bech32, BitcoinNetwork.Testnet, t_bech32],
      [BitcoinAddressFamily.Taproot, BitcoinNetwork.Mainnet, m_taproot],
      [BitcoinAddressFamily.Taproot, BitcoinNetwork.Testnet, t_taproot],
    ] as const)(
      'should handle the type = $type and network = $network arguments',
      (type, network, regex) => {
        const actual = fakeFinanceBitcoinAddress(fakerCore, {
          type,
          network,
        });

        expect(actual).toBeTruthy();
        expect(actual).toBeTypeOf('string');
        expect(actual).toSatisfy(isBtcAddress);
        expect(actual).toMatch(regex);
      }
    );
  },
});
