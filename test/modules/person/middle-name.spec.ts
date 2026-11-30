import { expect, it } from 'vitest';
import { fakerUK } from '../../../src';
import en from '../../../src/locales/en';
import { fakePersonMiddleName } from '../../../src/modules/person/middle-name';
import { testsFor } from '../../support/tests-for';

testsFor(fakePersonMiddleName, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs').capture('with sex', 'male');
  },
  seeded: (fakerCore) => {
    it('should return a random middle name', () => {
      const name = fakePersonMiddleName(fakerCore);

      expect(name).toBeTypeOf('string');
      expect(name.length).toBeGreaterThan(0);
    });

    it('should return a sex-specific middle name', () => {
      const {
        generic = [],
        female = [],
        male = [],
      } = fakerCore.locale.person.middle_name;

      const name = fakePersonMiddleName(fakerCore);
      expect([...generic, ...female, ...male]).toContain(name);

      const genericName = fakePersonMiddleName(fakerCore, 'generic');
      expect(generic).toContain(genericName);

      const femaleName = fakePersonMiddleName(fakerCore, 'female');
      expect([...generic, ...female]).toContain(femaleName);

      const maleName = fakePersonMiddleName(fakerCore, 'male');
      expect([...generic, ...male]).toContain(maleName);
    });

    it('should return a sex-specific middle name when no sex-generic middle name was defined', () => {
      const {
        generic,
        female = [],
        male = [],
      } = fakerUK.definitions.person.middle_name;

      expect(generic).toBeUndefined();

      const femaleName = fakerUK.person.middleName('female');
      expect(female).toContain(femaleName);

      const maleName = fakerUK.person.middleName('male');
      expect(male).toContain(maleName);
    });
  },
});
