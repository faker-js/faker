import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakePersonJobTitle } from '../../../src/modules/person/job-title';
import { testsFor } from '../../support/tests-for';

testsFor(fakePersonJobTitle, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a job title consisting of a descriptor, area, and type', () => {
      const { job_descriptor, job_area, job_type } = fakerCore.locale.person;

      const jobTitle = fakePersonJobTitle(fakerCore);

      expect(jobTitle).toBeTypeOf('string');
      expect(jobTitle.length).toBeGreaterThan(0);

      const [descriptor, level, job] = jobTitle.split(' ', 3);

      expect(job_descriptor).toContain(descriptor);
      expect(job_area).toContain(level);
      expect(job_type).toContain(job);
    });
  },
});
