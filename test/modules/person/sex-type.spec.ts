import { expect, it } from 'vitest';
import { Sex, fakePersonSexType } from '../../../src/modules/person/sex-type';
import { testsFor } from '../../support/tests-for';

testsFor(fakePersonSexType, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with includeGeneric=true', { includeGeneric: true })
      .capture('with includeGeneric=false', { includeGeneric: false });
  },
  seeded: (fakerCore) => {
    it('should return a sex type without generic by default', () => {
      const actual = fakePersonSexType(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect([Sex.Female, Sex.Male]).toContain(actual);
    });

    it('should return a sex type explicitly without generic', () => {
      const actual = fakePersonSexType(fakerCore, { includeGeneric: false });

      expect(actual).toBeTypeOf('string');
      expect([Sex.Female, Sex.Male]).toContain(actual);
    });

    it('should return a sex type including generic', () => {
      const actual = fakePersonSexType(fakerCore, { includeGeneric: true });

      expect(actual).toBeTypeOf('string');
      expect(Object.values(Sex)).toContain(actual);
    });
  },
});
