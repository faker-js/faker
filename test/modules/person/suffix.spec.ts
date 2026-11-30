import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakePersonSuffix } from '../../../src/modules/person/suffix';
import { testsFor } from '../../support/tests-for';

testsFor(fakePersonSuffix, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs').capture('with sex', 'male');
  },
  seeded: (fakerCore) => {
    it('should return a suffix', () => {
      const suffix = fakePersonSuffix(fakerCore);

      expect(suffix).toBeTypeOf('string');
      expect(fakerCore.locale.person.suffix).toContain(suffix);
    });
  },
});
