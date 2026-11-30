import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakePersonJobDescriptor } from '../../../src/modules/person/job-descriptor';
import { testsFor } from '../../support/tests-for';

testsFor(fakePersonJobDescriptor, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a descriptor', () => {
      const descriptor = fakePersonJobDescriptor(fakerCore);

      expect(descriptor).toBeTypeOf('string');
      expect(descriptor.length).toBeGreaterThan(0);

      expect(fakerCore.locale.person.job_descriptor).toContain(descriptor);
    });
  },
});
