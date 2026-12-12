import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakePersonSuffix } from '../../../src/modules/person/suffix';
import { testsFor } from '../../support/tests-for';

testsFor(fakePersonSuffix, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a suffix', () => {
      const actual = fakePersonSuffix(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.person.suffix).toContain(actual);
    });
  },
});
