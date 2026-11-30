import { expect, it } from 'vitest';
import { Sex } from '../../../src';
import { fakePersonSexType } from '../../../src/modules/person/sex-type';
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
      const sexType = fakePersonSexType(fakerCore);

      expect(sexType).toBeTypeOf('string');
      expect([Sex.Female, Sex.Male]).toContain(sexType);
    });

    it('should return a sex type explicitly without generic', () => {
      const sexType = fakePersonSexType(fakerCore, { includeGeneric: false });

      expect(sexType).toBeTypeOf('string');
      expect([Sex.Female, Sex.Male]).toContain(sexType);
    });

    it('should return a sex type including generic', () => {
      const sexType = fakePersonSexType(fakerCore, { includeGeneric: true });

      expect(sexType).toBeTypeOf('string');
      expect(Object.values(Sex)).toContain(sexType);
    });
  },
});
