import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeScienceChemicalElement } from '../../../src/modules/science/chemical-element';
import { testsFor } from '../../support/tests-for';

testsFor(fakeScienceChemicalElement, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return an object', () => {
      const name = fakeScienceChemicalElement(fakerCore);

      expect(name).toBeTypeOf('object');
    });

    it('should return a valid element name when referenced into', () => {
      const name = fakeScienceChemicalElement(fakerCore).name;

      expect(name).toBeTypeOf('string');
      expect(
        fakerCore.locale.science.chemical_element.find(
          (element) => element.name === name
        )
      ).toBeTruthy();
    });

    it('should return a valid element symbol when referenced into', () => {
      const symbol = fakeScienceChemicalElement(fakerCore).symbol;

      expect(symbol).toBeTypeOf('string');
      expect(
        fakerCore.locale.science.chemical_element.find(
          (element) => element.symbol === symbol
        )
      ).toBeTruthy();
    });

    it('should return a valid element atomic number when referenced into', () => {
      const atomicNumber = fakeScienceChemicalElement(fakerCore).atomicNumber;

      expect(atomicNumber).toBeTypeOf('number');
      expect(
        fakerCore.locale.science.chemical_element.find(
          (element) => element.atomicNumber === atomicNumber
        )
      ).toBeTruthy();
    });
  },
});
