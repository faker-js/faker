import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakePersonSex } from '../../../src/modules/person/sex';
import { testsFor } from '../../support/tests-for';

testsFor(fakePersonSex, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs').capture('with sex', 'male');
  },
  seeded: (fakerCore) => {
    it('should return a sex', () => {
      const sex = fakePersonSex(fakerCore);

      expect(sex).toBeTypeOf('string');
      expect(fakerCore.locale.person.sex).toContain(sex);
    });
  },
});
