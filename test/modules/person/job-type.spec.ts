import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakePersonJobType } from '../../../src/modules/person/job-type';
import { testsFor } from '../../support/tests-for';

testsFor(fakePersonJobType, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a job', () => {
      const actual = fakePersonJobType(fakerCore);

      expect(actual).toBeTypeOf('string');
      expect(actual.length).toBeGreaterThan(0);

      expect(fakerCore.locale.person.job_type).toContain(actual);
    });
  },
});
