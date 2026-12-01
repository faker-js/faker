import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakeCommerceDepartment } from '../../../src/modules/commerce/department';
import { testsFor } from '../../support/tests-for';

testsFor(fakeCommerceDepartment, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return random value from department array', () => {
      const actual = fakeCommerceDepartment(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(fakerCore.locale.commerce.department).toContain(actual);
    });
  },
});
