import { expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import { FakerError } from '../../../src/errors/faker-error';
import en from '../../../src/locales/en';
import { fakeFinanceCurrencySymbol } from '../../../src/modules/finance/currency-symbol';
import { testsFor } from '../../support/tests-for';

testsFor(fakeFinanceCurrencySymbol, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a string', () => {
      const actual = fakeFinanceCurrencySymbol(fakerCore);

      expect(actual).toBeTypeOf('string');
    });
  },
  manual: () => {
    it('should throw if no currency has a symbol', () => {
      const fakerCore = createFakerCore({
        locale: {
          finance: {
            currency: [
              {
                name: 'Test Currency',
                code: 'TST',
                symbol: '',
                numericCode: '000',
              },
            ],
          },
        },
      });

      expect(() => fakeFinanceCurrencySymbol(fakerCore)).toThrow(
        new FakerError(
          'Cannot get currency symbol from dataset with no currency symbols.'
        )
      );
    });
  },
});
