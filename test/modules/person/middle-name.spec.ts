import { expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import en from '../../../src/locales/en';
import uk from '../../../src/locales/uk';
import { fakePersonMiddleName } from '../../../src/modules/person/middle-name';
import { testsFor } from '../../support/tests-for';

testsFor(fakePersonMiddleName, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs').capture('with sex', 'male');
  },
  seeded: (fakerCore) => {
    it('should return a random middle name', () => {
      const actual = fakePersonMiddleName(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual.length).toBeGreaterThan(0);
    });

    it('should return a sex-specific middle name', () => {
      const {
        generic = [],
        female = [],
        male = [],
      } = fakerCore.locale.person.middle_name;

      const actual = fakePersonMiddleName(fakerCore);

      expect([...generic, ...female, ...male]).toContain(actual);

      const actualGeneric = fakePersonMiddleName(fakerCore, 'generic');

      expect(generic).toContain(actualGeneric);

      const actualFemale = fakePersonMiddleName(fakerCore, 'female');

      expect([...generic, ...female]).toContain(actualFemale);

      const actualMale = fakePersonMiddleName(fakerCore, 'male');

      expect([...generic, ...male]).toContain(actualMale);
    });
  },
  manual: () => {
    it('should return a sex-specific middle name when no sex-generic middle name was defined', () => {
      const fakerCore = createFakerCore({ locale: uk });
      const {
        generic,
        female = [],
        male = [],
      } = fakerCore.locale.person.middle_name;

      expect(generic).toBeUndefined();

      const actualFemale = fakePersonMiddleName(fakerCore, 'female');

      expect(female).toContain(actualFemale);

      const actualMale = fakePersonMiddleName(fakerCore, 'male');

      expect(male).toContain(actualMale);
    });
  },
});
