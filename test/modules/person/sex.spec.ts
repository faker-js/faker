import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakePersonSex } from '../../../src/modules/person/sex';
import { testsFor } from '../../support/tests-for';

testsFor(fakePersonSex, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a sex', () => {
      const actual = fakePersonSex(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.person.sex).toContain(actual);
    });
  },
});
