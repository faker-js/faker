import { expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import az from '../../../src/locales/az';
import en from '../../../src/locales/en';
import { fakePersonLastName } from '../../../src/modules/person/last-name';
import { testsFor } from '../../support/tests-for';

testsFor(fakePersonLastName, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs').capture('with sex', 'male');
  },
  seeded: (fakerCore) => {
    it('should return a random last name', () => {
      const actual = fakePersonLastName(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual.length).toBeGreaterThan(0);
    });

    it('should return a sex-specific last name', () => {
      const {
        generic = [],
        female = [],
        male = [],
      } = fakerCore.locale.person.last_name;

      const actual = fakePersonLastName(fakerCore);
      for (const part of actual.split(/[ -]/)) {
        expect([...generic, ...female, ...male]).toContain(part);
      }

      const actualGeneric = fakePersonLastName(fakerCore, 'generic');
      for (const part of actualGeneric.split(/[ -]/)) {
        expect(generic).toContain(part);
      }

      const actualFemale = fakePersonLastName(fakerCore, 'female');
      for (const part of actualFemale.split(/[ -]/)) {
        expect([...generic, ...female]).toContain(part);
      }

      const actualMale = fakePersonLastName(fakerCore, 'male');
      for (const part of actualMale.split(/[ -]/)) {
        expect([...generic, ...male]).toContain(part);
      }
    });
  },

  manual: () => {
    it('should return a sex-specific last name when no sex-generic last name was defined', () => {
      const fakerCore = createFakerCore({ locale: az });
      const {
        generic,
        female = [],
        male = [],
      } = fakerCore.locale.person.last_name;

      expect(generic).toBeUndefined();

      const actual = fakePersonLastName(fakerCore);
      for (const part of actual.split(/[ -]/)) {
        expect([...female, ...male]).toContain(part);
      }

      const actualFemale = fakePersonLastName(fakerCore, 'female');
      for (const part of actualFemale.split(/[ -]/)) {
        expect(female).toContain(part);
      }

      const actualMale = fakePersonLastName(fakerCore, 'male');
      for (const part of actualMale.split(/[ -]/)) {
        expect(male).toContain(part);
      }
    });
  },
});
