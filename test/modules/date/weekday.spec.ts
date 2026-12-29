import { expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import en from '../../../src/locales/en';
import ru from '../../../src/locales/ru';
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
      const actual = fakeDateWeekday(fakerCore);

      expect(fakerCore.locale.date.weekday.wide).toContain(actual);
    });

    it('should return random value from date.weekday.abbr array for abbreviated option', () => {
      const actual = fakeDateWeekday(fakerCore, { abbreviated: true });

      expect(fakerCore.locale.date.weekday.abbr).toContain(actual);
    });
  },
  manual: () => {
    it('should return random value from date.weekday.wide array for context option when date.weekday.wide_context array is missing', () => {
      // Use a locale (e.g. the default en) which has no wide_context array
      const fakerCore = createFakerCore({ locale: en });
      const actual = fakeDateWeekday(fakerCore, { context: true });

      expect(fakerCore.locale.date.weekday.wide).toContain(actual);
    });

    it('should return random value from date.weekday.abbr array for abbreviated and context option when date.weekday.abbr_context array is missing', () => {
      // Use a locale (e.g. the default en) which has no abbr_context array
      const fakerCore = createFakerCore({ locale: en });
      const actual = fakeDateWeekday(fakerCore, {
        abbreviated: true,
        context: true,
      });

      expect(fakerCore.locale.date.weekday.abbr).toContain(actual);
    });

    it('should return random value from date.weekday.wide_context array for context option', () => {
      // Use a locale (e.g. ru) which has a wide_context array
      const fakerCore = createFakerCore({ locale: ru });
      const actual = fakeDateWeekday(fakerCore, { context: true });

      expect(fakerCore.locale.date.weekday.wide_context).toContain(actual);
    });

    it('should return random value from date.weekday.abbr_context array for abbreviated and context option', () => {
      // Use a locale (e.g. ru) which has an abbr_context array
      const fakerCore = createFakerCore({ locale: ru });
      const actual = fakeDateWeekday(fakerCore, {
        abbreviated: true,
        context: true,
      });

      expect(fakerCore.locale.date.weekday.abbr_context).toContain(actual);
    });
  },
});
