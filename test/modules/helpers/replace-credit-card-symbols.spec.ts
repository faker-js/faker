import { expect, it } from 'vitest';
import { luhnCheck } from '../../../src/modules/helpers/_luhn-check';
import { fakeHelpersReplaceCreditCardSymbols } from '../../../src/modules/helpers/replace-credit-card-symbols';
import { testsFor } from '../../support/tests-for';

testsFor(fakeHelpersReplaceCreditCardSymbols, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('only symbols', '####-[4-9]-##!!-L')
      .capture('some string', '^1234567890ß´°!"§$%&/()=?`+#*,..-;:_L');
  },
  seeded: (fakerCore) => {
    it('returns a credit card number given a schema', () => {
      const actual = fakeHelpersReplaceCreditCardSymbols(
        fakerCore,
        '6453-####-####-####-###L'
      );

      expect(actual).toMatch(
        /^6453-([0-9]){4}-([0-9]){4}-([0-9]){4}-([0-9]){4}$/
      );
      expect(actual).toSatisfy(luhnCheck);
    });

    it('supports different symbols', () => {
      const actual = fakeHelpersReplaceCreditCardSymbols(
        fakerCore,
        '6453-****-****-****-***L',
        '*'
      );

      expect(actual).toMatch(
        /^6453-([0-9]){4}-([0-9]){4}-([0-9]){4}-([0-9]){4}$/
      );
      expect(actual).toSatisfy(luhnCheck);
    });

    it.each([
      [
        /^6453-([0-9]){4}-([0-9]){4}-([0-9]){4}-([0-9]){4}$/,
        '6453-*{4}-*{4}-*{4}-*{3}L',
        '*',
      ],
      [
        /^645[5-9]-([0-9]){4,6}-([0-9]){1,2}-([0-9]){4,6}-([0-9]){4}$/,
        '645[5-9]-#{4,6}-#{1,2}-#{4,6}-#{3}L',
        // default
      ],
    ] as const)(
      'handles regexp style input',
      (regexp: RegExp, schema: string, symbol?: string) => {
        const actual = fakeHelpersReplaceCreditCardSymbols(
          fakerCore,
          schema,
          symbol
        );

        expect(actual).toMatch(regexp);
        expect(actual).toSatisfy(luhnCheck);
      }
    );
  },
});
