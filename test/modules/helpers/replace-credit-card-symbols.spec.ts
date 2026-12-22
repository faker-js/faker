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
      const number = fakeHelpersReplaceCreditCardSymbols(
        fakerCore,
        '6453-####-####-####-###L'
      );
      expect(number).toMatch(
        /^6453-([0-9]){4}-([0-9]){4}-([0-9]){4}-([0-9]){4}$/
      );
      expect(number).toSatisfy(luhnCheck);
    });

    it('supports different symbols', () => {
      const number = fakeHelpersReplaceCreditCardSymbols(
        fakerCore,
        '6453-****-****-****-***L',
        '*'
      );
      expect(number).toMatch(
        /^6453-([0-9]){4}-([0-9]){4}-([0-9]){4}-([0-9]){4}$/
      );
      expect(number).toSatisfy(luhnCheck);
    });

    it('handles regexp style input', () => {
      let number = fakeHelpersReplaceCreditCardSymbols(
        fakerCore,
        '6453-*{4}-*{4}-*{4}-*{3}L',
        '*'
      );
      expect(number).toMatch(
        /^6453-([0-9]){4}-([0-9]){4}-([0-9]){4}-([0-9]){4}$/
      );
      expect(number).toSatisfy(luhnCheck);
      number = fakeHelpersReplaceCreditCardSymbols(
        fakerCore,
        '645[5-9]-#{4,6}-#{1,2}-#{4,6}-#{3}L'
      );
      expect(number).toMatch(
        /^645[5-9]-([0-9]){4,6}-([0-9]){1,2}-([0-9]){4,6}-([0-9]){4}$/
      );
      expect(number).toSatisfy(luhnCheck);
    });
  },
});
