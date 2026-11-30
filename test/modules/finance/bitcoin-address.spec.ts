import isCreditCard from 'validator/lib/isCreditCard';
import isLuhnNumber from 'validator/lib/isLuhnNumber';
import { describe, expect, it } from 'vitest';
import { allLocales } from '../../../src';
import {
  BitcoinAddressFamily,
  BitcoinNetwork,
} from '../../../src/modules/finance';
import { fakeFinanceBitcoinAddress } from '../../../src/modules/finance/bitcoin-address';
import { fakeFinanceCreditCardNumber } from '../../../src/modules/finance/credit-card-number';
import { testsFor } from '../../support/tests-for';

describe('finance locale data', () => {
  // Dedicated type for readability purposes
  type KnownProvider = Exclude<
    Parameters<typeof isCreditCard>[1],
    undefined
  >['provider'];

  function getKnownProvider(value: string | undefined): KnownProvider {
    // taken from definitions of validatorjs:
    // https://github.com/validatorjs/validator.js/blob/72573b3d1d8ab2e6575e6bba1cbe2b01f95f4935/src/lib/isCreditCard.js#L4-L12
    const providers: Record<string, KnownProvider> = {
      american_express: 'amex',
      diners_club: 'dinersclub',
      discover: 'discover',
      jcb: 'jcb',
      mastercard: 'mastercard',
      unionpay: 'unionpay',
      visa: 'visa',
    };

    const knownProvider = providers[value ?? ''];
    if (knownProvider == null) {
      throw new Error(
        `Issuer "${value}" is not a known provider for validatorjs. Because of that the validity of it's patterns can not be verified.`
      );
    }

    return knownProvider;
  }

  const localesWithData = Object.entries(allLocales).filter(
    ([, data]) => Object.keys(data.finance?.credit_card ?? {}).length > 0
  );
  describe.each(localesWithData)(`%s`, (_localeName, localeData) => {
    describe('credit cards', () => {
      describe('issuer', () => {
        describe.each(Object.entries(localeData.finance?.credit_card ?? {}))(
          '%s',
          (issuerName, issuerPatterns) => {
            function isCreditCardFromIssuer(value: string) {
              return isCreditCard(value, {
                provider: getKnownProvider(issuerName),
              });
            }

            it.each(issuerPatterns)(
              'pattern "%s" should generate a valid credit card number',
              (pattern) => {
                const result = fakeFinanceCreditCardNumber(fakerCore, pattern);
                expect(result).toSatisfy(isLuhnNumber);
                expect(result).toSatisfy(isCreditCardFromIssuer);
              }
            );
          }
        );
      });
    });
  });
});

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
    const m_legacy = /^1[A-HJ-NP-Za-km-z1-9]{25,39}$/;

    const t_legacy = /^m[A-HJ-NP-Za-km-z1-9]{25,39}$/;

    const m_segwit = /^3[A-HJ-NP-Za-km-z1-9]{25,39}$/;

    const t_segwit = /^2[A-HJ-NP-Za-km-z1-9]{25,39}$/;

    const m_bech32 = /^bc1[ac-hj-np-z02-9]{39,39}$/;

    const t_bech32 = /^tb1[ac-hj-np-z02-9]{39,39}$/;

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

    it('should return a valid bitcoin address', () => {
      const bitcoinAddress = fakeFinanceBitcoinAddress(fakerCore);

      expect(bitcoinAddress).toBeTruthy();
      expect(bitcoinAddress).toBeTypeOf('string');
      expect(bitcoinAddress).toSatisfy(isBtcAddress);
    });

    it.each([
      [BitcoinAddressFamily.Legacy, m_legacy],
      [BitcoinAddressFamily.Segwit, m_segwit],
      [BitcoinAddressFamily.Bech32, m_bech32],
      [BitcoinAddressFamily.Taproot, m_taproot],
    ] as const)('should handle the type = $type argument', (type, regex) => {
      const bitcoinAddress = fakeFinanceBitcoinAddress(fakerCore, {
        type,
      });

      expect(bitcoinAddress).toBeTruthy();
      expect(bitcoinAddress).toBeTypeOf('string');
      expect(bitcoinAddress).toSatisfy(isBtcAddress);
      expect(bitcoinAddress).toMatch(regex);
    });

    it.each([
      [BitcoinNetwork.Mainnet, [m_legacy, m_segwit, m_bech32, m_taproot]],
      [BitcoinNetwork.Testnet, [t_legacy, t_segwit, t_bech32, t_taproot]],
    ] as const)(
      'should handle the network = $network argument',
      (network, regexes) => {
        const bitcoinAddress = fakeFinanceBitcoinAddress(fakerCore, {
          network,
        });

        expect(bitcoinAddress).toBeTruthy();
        expect(bitcoinAddress).toBeTypeOf('string');
        expect(bitcoinAddress).toSatisfy(isBtcAddress);
        expect(bitcoinAddress).toSatisfy((v: string) =>
          regexes.some((r) => r.test(v))
        );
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
        const bitcoinAddress = fakeFinanceBitcoinAddress(fakerCore, {
          type,
          network,
        });

        expect(bitcoinAddress).toBeTruthy();
        expect(bitcoinAddress).toBeTypeOf('string');
        expect(bitcoinAddress).toSatisfy(isBtcAddress);
        expect(bitcoinAddress).toMatch(regex);
      }
    );
  },
});
