import { expect, it } from 'vitest';
import { createFakerCore } from '../../../src/core';
import en from '../../../src/locales/en';
import ru from '../../../src/locales/ru';
import { fakeDateMonth } from '../../../src/modules/date/month';
import { testsFor } from '../../support/tests-for';

testsFor(fakeDateMonth, {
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
    it('should return random value from date.month.wide array by default', () => {
      const actual = fakeDateMonth(fakerCore);

      expect(fakerCore.locale.date.month.wide).toContain(actual);
    });

    it('should return random value from date.month.abbr array for abbreviated option', () => {
      const actual = fakeDateMonth(fakerCore, { abbreviated: true });

      expect(fakerCore.locale.date.month.abbr).toContain(actual);
    });
  },
  manual: () => {
    it('should return random value from date.month.wide array for context option when date.month.wide_context array is missing', () => {
      // Use a locale (e.g. the default en) which has no wide_context array
      const fakerCore = createFakerCore({ locale: en });
      const actual = fakeDateMonth(fakerCore, { context: true });

      expect(fakerCore.locale.date.month.wide).toContain(actual);
    });

    it('should return random value from date.month.abbr array for abbreviated and context option when date.month.abbr_context array is missing', () => {
      // Use a locale (e.g. the default en) which has no abbr_context array
      const fakerCore = createFakerCore({ locale: en });
      const actual = fakeDateMonth(fakerCore, {
        abbreviated: true,
        context: true,
      });

      expect(fakerCore.locale.date.month.abbr).toContain(actual);
    });

    it('should return random value from date.month.wide_context array for context option', () => {
      // Use a locale which has a wide_context array
      const fakerCore = createFakerCore({ locale: ru });
      const actual = fakeDateMonth(fakerCore, { context: true });

      expect(fakerCore.locale.date.month.wide_context).toContain(actual);
    });

    it('should return random value from date.month.abbr_context array for abbreviated and context option', () => {
      // Use a locale (e.g. ru) which has an abbr_context array
      const fakerCore = createFakerCore({ locale: ru });
      const actual = fakeDateMonth(fakerCore, {
        abbreviated: true,
        context: true,
      });

      expect(fakerCore.locale.date.month.abbr_context).toContain(actual);
    });
  },
});
