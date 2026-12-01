import { expect, it } from 'vitest';
import { FakerError } from '../../../src/errors/faker-error';
import { fakeNumberRomanNumeral } from '../../../src/modules/number/roman-numeral';
import { testsFor } from '../../support/tests-for';

testsFor(fakeNumberRomanNumeral, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with number value', 1000)
      .capture('with only min', { min: 5 })
      .capture('with only max', { max: 165 })
      .capture('with min as 1', { min: 1 })
      .capture('with max as 3999', { max: 3999 })
      .capture('with min and max', { min: 100, max: 502 });
  },
  seeded: (fakerCore) => {
    it('should generate a Roman numeral within default range', () => {
      const actual = fakeNumberRomanNumeral(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual).toMatch(/^[IVXLCDM]+$/);
    });

    it('should generate a Roman numeral with max value of 1000', () => {
      const actual = fakeNumberRomanNumeral(fakerCore, 1000);

      expect(actual).toMatch(/^[IVXLCDM]+$/);
    });

    it.each(
      Object.entries({
        I: 1,
        IV: 4,
        IX: 9,
        X: 10,
        XXVII: 27,
        XC: 90,
        XCIX: 99,
        CCLXIII: 263,
        DXXXVI: 536,
        DCCXIX: 719,
        MDCCCLI: 1851,
        MDCCCXCII: 1892,
        MMCLXXXIII: 2183,
        MMCMXLIII: 2943,
        MMMDCCLXVI: 3766,
        MMMDCCLXXIV: 3774,
        MMMCMXCIX: 3999,
      })
    )(
      'should generate a Roman numeral %s for value %d',
      (expected: string, value: number) => {
        const actual = fakeNumberRomanNumeral(fakerCore, {
          min: value,
          max: value,
        });

        expect(actual).toBe(expected);
      }
    );

    it('should throw when min value is less than 1', () => {
      expect(() => {
        fakeNumberRomanNumeral(fakerCore, { min: 0 });
      }).toThrow(new FakerError('Min value 0 should be 1 or greater.'));
    });

    it('should throw when max value is greater than 3999', () => {
      expect(() => {
        fakeNumberRomanNumeral(fakerCore, { max: 4000 });
      }).toThrow(new FakerError('Max value 4000 should be 3999 or less.'));
    });

    it('should throw when max value is less than min value', () => {
      expect(() => {
        fakeNumberRomanNumeral(fakerCore, { min: 500, max: 100 });
      }).toThrow(new FakerError('Max 100 should be greater than min 500.'));
    });
  },
});
