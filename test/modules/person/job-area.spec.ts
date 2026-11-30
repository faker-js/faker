import { expect, it } from 'vitest';
import en from '../../../src/locales/en';
import { fakePersonJobArea } from '../../../src/modules/person/job-area';
import { testsFor } from '../../support/tests-for';

testsFor(fakePersonJobArea, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a level', () => {
      const level = fakePersonJobArea(fakerCore);

      expect(level).toBeTypeOf('string');
      expect(level.length).toBeGreaterThan(0);

      expect(fakerCore.locale.person.job_area).toContain(level);
    });
  },
});
