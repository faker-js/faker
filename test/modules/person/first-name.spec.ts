import { expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import az from '../../../src/locales/az';
import en from '../../../src/locales/en';
import { fakePersonFirstName } from '../../../src/modules/person/first-name';
import { testsFor } from '../../support/tests-for';

testsFor(fakePersonFirstName, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs').capture('with sex', 'male');
  },
  seeded: (fakerCore) => {
    it('should return a random first name', () => {
      const actual = fakePersonFirstName(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual.length).toBeGreaterThan(0);
    });

    it('should return a sex-specific first name', () => {
      const {
        generic = [],
        female = [],
        male = [],
      } = fakerCore.locale.person.first_name;

      const actual = fakePersonFirstName(fakerCore);

      expect([...generic, ...female, ...male]).toContain(actual);

      const actualGeneric = fakePersonFirstName(fakerCore, 'generic');

      expect(generic).toContain(actualGeneric);

      const actualFemale = fakePersonFirstName(fakerCore, 'female');

      expect([...generic, ...female]).toContain(actualFemale);

      const actualMale = fakePersonFirstName(fakerCore, 'male');

      expect([...generic, ...male]).toContain(actualMale);
    });
  },

  manual: () => {
    it('should return a sex-specific first name when no sex-generic first name was defined', () => {
      const fakerCore = createFakerCore({ locale: az });
      const {
        generic,
        female = [],
        male = [],
      } = fakerCore.locale.person.first_name;

      expect(generic).toBeUndefined();

      const actual = fakePersonFirstName(fakerCore);

      expect([...female, ...male]).toContain(actual);

      const actualFemale = fakePersonFirstName(fakerCore, 'female');

      expect(female).toContain(actualFemale);

      const actualMale = fakePersonFirstName(fakerCore, 'male');

      expect(male).toContain(actualMale);
    });
  },
});
