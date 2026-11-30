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
      const prefix = fakePersonPrefix(fakerCore);

      expect(prefix).toBeTypeOf('string');
      expect(prefix.length).toBeGreaterThan(0);
    });

    it('should return a sex-specific prefix', () => {
      const {
        generic = [],
        female = [],
        male = [],
      } = fakerCore.locale.person.prefix;

      const name = fakePersonPrefix(fakerCore);
      expect([...generic, ...female, ...male]).toContain(name);

      const genericName = fakePersonPrefix(fakerCore, 'generic');
      expect(generic).toContain(genericName);

      const femaleName = fakePersonPrefix(fakerCore, 'female');
      expect([...generic, ...female]).toContain(femaleName);

      const maleName = fakePersonPrefix(fakerCore, 'male');
      expect([...generic, ...male]).toContain(maleName);
    });
  },
});
