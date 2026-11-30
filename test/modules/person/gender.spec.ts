import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakePersonGender } from '../../../src/modules/person/gender';
import { testsFor } from '../../support/tests-for';

testsFor(fakePersonGender, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a default gender', () => {
      const gender = fakePersonGender(fakerCore);

      expect(gender).toBeTypeOf('string');
      expect(fakerCore.locale.person.gender).toContain(gender);
    });
  },
});
