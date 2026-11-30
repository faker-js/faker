import { expect, it } from 'vitest';
import { fakerAZ } from '../../../src';
import en from '../../../src/locales/en';
import { fakeDateWeekday } from '../../../src/modules/date/weekday';
import { testsFor } from '../../support/tests-for';

testsFor(fakeDateWeekday, {
  fakerOptions: { locale: en },
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with abbreviated = true', { abbreviated: true })
      .capture('with context = true', { context: true })
      .capture('with abbreviated = true and context = true', {
        abbreviated: true,
        context: true,
      });
  },
  seeded: (fakerCore) => {
    it('should return random value from date.weekday.wide array by default', () => {
      const weekday = fakeDateWeekday(fakerCore);
      expect(fakerCore.locale.date.weekday.wide).toContain(weekday);
    });

    it('should return random value from date.weekday.wide_context array for context option', () => {
      // Use a locale (e.g. az) which has a wide_context array
      const weekday = fakerAZ.date.weekday({ context: true });
      expect(fakerAZ.definitions.date.weekday.wide_context).toContain(weekday);
    });

    it('should return random value from date.weekday.abbr array for abbreviated option', () => {
      const weekday = fakeDateWeekday(fakerCore, { abbreviated: true });
      expect(fakerCore.locale.date.weekday.abbr).toContain(weekday);
    });

    it('should return random value from date.weekday.abbr_context array for abbreviated and context option', () => {
      // Use a locale (e.g. az) which has a abbr_context array
      const weekday = fakerAZ.date.weekday({
        abbreviated: true,
        context: true,
      });
      expect(fakerAZ.definitions.date.weekday.abbr_context).toContain(weekday);
    });

    it('should return random value from date.weekday.wide array for context option when date.weekday.wide_context array is missing', () => {
      // Use a locale (e.g. the default en) which has no wide_context array
      const weekday = fakeDateWeekday(fakerCore, { context: true });
      expect(fakerCore.locale.date.weekday.wide).toContain(weekday);
    });

    it('should return random value from date.weekday.abbr array for abbreviated and context option when date.weekday.abbr_context array is missing', () => {
      // Use a locale (e.g. the default en) which has no abbr_context array
      const weekday = fakeDateWeekday(fakerCore, {
        abbreviated: true,
        context: true,
      });
      expect(fakerCore.locale.date.weekday.abbr).toContain(weekday);
    });
  },
});
