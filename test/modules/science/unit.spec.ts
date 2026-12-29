import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeScienceUnit } from '../../../src/modules/science/unit';
import { testsFor } from '../../support/tests-for';

testsFor(fakeScienceUnit, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return an object', () => {
      const actual = fakeScienceUnit(fakerCore);

      expect(actual).toBeTypeOf('object');
    });

    it('should return a valid unit name when referenced into', () => {
      const { name } = fakeScienceUnit(fakerCore);

      expect(name).toBeTypeOf('string');
      expect(
        fakerCore.locale.science.unit.find((unit) => unit.name === name)
      ).toBeTruthy();
    });

    it('should return a valid unit symbol when referenced into', () => {
      const { symbol } = fakeScienceUnit(fakerCore);

      expect(symbol).toBeTypeOf('string');
      expect(
        fakerCore.locale.science.unit.find((unit) => unit.symbol === symbol)
      ).toBeTruthy();
    });
  },
});
