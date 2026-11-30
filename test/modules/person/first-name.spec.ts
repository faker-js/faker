import { expect, it } from 'vitest';
import { fakerAZ } from '../../../src';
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
      const name = fakePersonFirstName(fakerCore);

      expect(name).toBeTypeOf('string');
      expect(name.length).toBeGreaterThan(0);
    });

    it('should return a sex-specific first name', () => {
      const {
        generic = [],
        female = [],
        male = [],
      } = fakerCore.locale.person.first_name;

      const name = fakePersonFirstName(fakerCore);
      expect([...generic, ...female, ...male]).toContain(name);

      const genericName = fakePersonFirstName(fakerCore, 'generic');
      expect(generic).toContain(genericName);

      const femaleName = fakePersonFirstName(fakerCore, 'female');
      expect([...generic, ...female]).toContain(femaleName);

      const maleName = fakePersonFirstName(fakerCore, 'male');
      expect([...generic, ...male]).toContain(maleName);
    });

    it('should return a sex-specific first name when no sex-generic first name was defined', () => {
      const {
        generic,
        female = [],
        male = [],
      } = fakerAZ.definitions.person.first_name;

      expect(generic).toBeUndefined();

      const name = fakerAZ.person.firstName();
      expect([...female, ...male]).toContain(name);

      const femaleName = fakerAZ.person.firstName('female');
      expect(female).toContain(femaleName);

      const maleName = fakerAZ.person.firstName('male');
      expect(male).toContain(maleName);
    });
  },
});
