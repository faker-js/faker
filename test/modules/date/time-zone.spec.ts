import { expect, it } from 'vitest';
import { allLocales } from '../../../src';
import en from '../../../src/locales/en';
import { fakeDateTimeZone } from '../../../src/modules/date/time-zone';
import { testsFor } from '../../support/tests-for';

testsFor(fakeDateTimeZone, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry.capture('noArgs');
  },
  seeded: (fakerCore) => {
    it('should return a random timezone', () => {
      const actual = fakeDateTimeZone(fakerCore);
      expect(fakerCore.locale.date.time_zone).toContain(actual);
    });

    it('should have timezones in the base locale', () => {
      expect(allLocales.base.date?.time_zone).toSatisfy(Array.isArray);
      expect(allLocales.base.date?.time_zone?.length).toBeGreaterThan(0);
    });

    it.each(Object.entries(allLocales).filter(([locale]) => locale !== 'base'))(
      'should not have any timezones in %s',
      (_, data) => {
        expect(data.date?.time_zone).toBeUndefined();
      }
    );
  },
});
