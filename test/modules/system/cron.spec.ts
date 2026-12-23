import { expect, it, vi } from 'vitest';
import type { FakerCore } from '../../../src/core';
import { fakeSystemCron } from '../../../src/modules/system/cron';
import { testsFor } from '../../support/tests-for';

testsFor(fakeSystemCron, {
  snapshots: (registry) => {
    registry
      .capture('noArgs')
      .capture('with includeYear true', { includeYear: true })
      .capture('with includeYear false', { includeYear: false })
      .capture('with includeNonStandard true', { includeNonStandard: true })
      .capture('with includeNonStandard false', { includeNonStandard: false });
  },
  seeded: (fakerCore) => {
    const regex =
      /^([0-9]|[1-5]\d|\*) ([0-9]|1\d|2[0-3]|\*) ([1-9]|[12]\d|3[01]|\*|\?) ([1-9]|1[0-2]|\*) ([0-6]|\*|\?|[A-Z]{3}) ((19[7-9]d)|20\d{2}|\*)?/;

    const regexElements = regex.toString().replaceAll('/', '').split(' ');

    it.each([
      [{}, 5],
      [{ includeYear: false }, 5],
      [{ includeYear: true }, 6],
    ])(
      'should return cron expression with correct number of valid elements - %o, %d',
      (options, count: number) => {
        const actual = fakeSystemCron(fakerCore, options).split(' ');

        expect(actual).toHaveLength(count);
        for (const [index, cronElement] of actual.entries()) {
          expect(
            cronElement,
            `generated cron, ${cronElement} should match regex ${regexElements[index]}`
          ).toMatch(new RegExp(regexElements[index]));
        }
      }
    );

    it('should never put ? in both day-of-month and day-of-week', async () => {
      // Force `?` whenever it is one of the options, so both day fields
      // would get it without the guard. Import a fresh copy of the
      // function so the mock does not leak into the other tests.
      vi.resetModules();
      vi.doMock(
        import('../../../src/modules/helpers/array-element'),
        async (importOriginal) => {
          const { fakeHelpersArrayElement: original } = await importOriginal();
          return {
            fakeHelpersArrayElement: <T>(
              fakerCore: FakerCore,
              array: ReadonlyArray<T>
            ): T =>
              array.includes('?' as T)
                ? ('?' as T)
                : original(fakerCore, array),
          };
        }
      );

      try {
        const { fakeSystemCron } =
          await import('../../../src/modules/system/cron');
        const actual = fakeSystemCron(fakerCore);
        const fields = actual.split(' ');
        const day = fields[2];
        const dayOfWeek = fields[4];

        expect(day).toBe('?');
        expect(dayOfWeek).not.toBe('?');
      } finally {
        vi.doUnmock('../../../src/modules/helpers/array-element');
        vi.resetModules();
      }
    });

    it('should be able to return non-standard cron expressions', () => {
      const validResults = new Set('0123456789*@');
      const actual = fakeSystemCron(fakerCore, { includeNonStandard: true });

      expect(
        actual[0],
        'generated cron, string should contain standard or non-standard cron labels'
      ).toSatisfy((value: string) => validResults.has(value));
    });
  },
});
