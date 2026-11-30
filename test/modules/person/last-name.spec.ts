import { expect, it } from 'vitest';
import { fakerAZ } from '../../../src';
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
      const name = fakePersonLastName(fakerCore);

      expect(name).toBeTypeOf('string');
      expect(name.length).toBeGreaterThan(0);
    });

    it('should return a sex-specific last name', () => {
      const {
        generic = [],
        female = [],
        male = [],
      } = fakerCore.locale.person.last_name;

      const name = fakePersonLastName(fakerCore);
      for (const part of name.split(/[ -]/)) {
        expect([...generic, ...female, ...male]).toContain(part);
      }

      const genericName = fakePersonLastName(fakerCore, 'generic');
      for (const part of genericName.split(/[ -]/)) {
        expect(generic).toContain(part);
      }

      const femaleName = fakePersonLastName(fakerCore, 'female');
      for (const part of femaleName.split(/[ -]/)) {
        expect([...generic, ...female]).toContain(part);
      }

      const maleName = fakePersonLastName(fakerCore, 'male');
      for (const part of maleName.split(/[ -]/)) {
        expect([...generic, ...male]).toContain(part);
      }
    });

    it('should return a sex-specific last name when no sex-generic last name was defined', () => {
      const {
        generic,
        female = [],
        male = [],
      } = fakerAZ.definitions.person.last_name;

      expect(generic).toBeUndefined();

      const name = fakerAZ.person.lastName();
      for (const part of name.split(/[ -]/)) {
        expect([...female, ...male]).toContain(part);
      }

      const femaleName = fakerAZ.person.lastName('female');
      for (const part of femaleName.split(/[ -]/)) {
        expect(female).toContain(part);
      }

      const maleName = fakerAZ.person.lastName('male');
      for (const part of maleName.split(/[ -]/)) {
        expect(male).toContain(part);
      }
    });
  },
});
