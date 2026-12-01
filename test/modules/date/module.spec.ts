import { afterEach, describe, expect, it, vi } from 'vitest';
import { faker } from '../../../src';
import { DateModule } from '../../../src/modules/date/module';
import { SimpleDateModule } from '../../../src/modules/date/simple-module';
import { snapshotModuleApi } from '../../support/snapshot-module-api';

describe('date', () => {
  snapshotModuleApi({ SimpleDateModule, DateModule });

  // TODO @ST-DDT 2026-12-01: Move these tests to test/utils
  describe('refDateSource', () => {
    afterEach(() => {
      faker.setDefaultRefDate();
    });

    it('should use the refDateSource when refDate is not provided (with function)', () => {
      faker.setDefaultRefDate(() => new Date(Date.UTC(2020, 0, 1)));
      faker.seed(20200101);
      const date = faker.date.past();
      expect(date).toBeInstanceOf(Date);
      expect(date).toMatchInlineSnapshot(`2019-11-06T02:07:17.181Z`);

      faker.seed(20200101);
      const date2 = faker.date.past();
      expect(date2).toMatchInlineSnapshot(`2019-11-06T02:07:17.181Z`);
    });

    it('should use the refDateSource when refDate is not provided (with value)', () => {
      faker.setDefaultRefDate(Date.UTC(2020, 0, 1));
      faker.seed(20200101);
      const date = faker.date.past();
      expect(date).toMatchInlineSnapshot(`2019-11-06T02:07:17.181Z`);

      faker.seed(20200101);
      const date2 = faker.date.past();
      expect(date2).toMatchInlineSnapshot(`2019-11-06T02:07:17.181Z`);
    });

    it('should not use the refDateSource when refDate is provided (with function)', () => {
      const spy = vi.fn<() => Date>();
      faker.setDefaultRefDate(spy);
      faker.seed(20200101);

      const date = faker.date.past({ refDate: Date.UTC(2020, 0, 1) });
      expect(date).toBeInstanceOf(Date);
      expect(date).toMatchInlineSnapshot(`2019-11-06T02:07:17.181Z`);

      faker.seed(20200101);
      const date2 = faker.date.past({ refDate: Date.UTC(2020, 0, 1) });
      expect(date2).toMatchInlineSnapshot(`2019-11-06T02:07:17.181Z`);

      expect(spy).not.toHaveBeenCalled();
    });
  });
});
