import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakePersonPrefix } from '../../../src/modules/person/prefix';
import { testsFor } from '../../support/tests-for';

testsFor(fakePersonPrefix, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs').capture('with sex', 'male');
  },
  seeded: (fakerCore) => {
    it('should return a prefix', () => {
      const actual = fakePersonPrefix(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual.length).toBeGreaterThan(0);
    });

    it('should return a sex-specific prefix', () => {
      const {
        generic = [],
        female = [],
        male = [],
      } = fakerCore.locale.person.prefix;

      const actual = fakePersonPrefix(fakerCore);

      expect([...generic, ...female, ...male]).toContain(actual);

      const actualGeneric = fakePersonPrefix(fakerCore, 'generic');

      expect(generic).toContain(actualGeneric);

      const actualFemale = fakePersonPrefix(fakerCore, 'female');

      expect([...generic, ...female]).toContain(actualFemale);

      const actualMale = fakePersonPrefix(fakerCore, 'male');

      expect([...generic, ...male]).toContain(actualMale);
    });
  },
});
