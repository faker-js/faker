import { describe, expect, it, vi } from 'vitest';
import { createFakerCore } from '../../src/core';
import { fakeDatePast } from '../../src/modules/date/past';
import { getDefaultRefDate } from '../../src/utils/get-default-ref-date';
import { setDefaultRefDate } from '../../src/utils/set-default-ref-date';

describe('refDateSource', () => {
  it('should have a default refDateSource', async () => {
    const fakerCore = createFakerCore();
    const before = new Date();
    const actual1 = getDefaultRefDate(fakerCore);
    const after1 = new Date();

    expect(actual1).toBeInstanceOf(Date);
    expect(actual1).greaterThanOrEqual(before);
    expect(actual1).lessThanOrEqual(after1);

    await new Promise((resolve) => setTimeout(resolve, 10));
    const actual2 = getDefaultRefDate(fakerCore);
    const after2 = new Date();

    expect(actual2).toBeInstanceOf(Date);
    expect(actual2).greaterThan(after1);
    expect(actual2).lessThanOrEqual(after2);
  });

  it('should not affect other instances', () => {
    const fakerCore1 = createFakerCore();
    const fakerCore2 = createFakerCore();
    const before = new Date();

    setDefaultRefDate(fakerCore1, new Date(Date.UTC(2020, 0, 1)));

    const actual1 = getDefaultRefDate(fakerCore1);
    const actual2 = getDefaultRefDate(fakerCore2);

    expect(actual1).toMatchInlineSnapshot(`2020-01-01T00:00:00.000Z`);
    expect(actual1).lessThan(before);
    expect(actual1).not.toEqual(actual2);
    expect(actual2).greaterThanOrEqual(before);
  });

  it('should support a static refDateSource', () => {
    const fakerCore = createFakerCore();
    setDefaultRefDate(fakerCore, () => new Date(Date.UTC(2020, 0, 1)));

    const actual1 = getDefaultRefDate(fakerCore);

    expect(actual1).toBeInstanceOf(Date);
    expect(actual1).toMatchInlineSnapshot(`2020-01-01T00:00:00.000Z`);

    const actual2 = getDefaultRefDate(fakerCore);

    expect(actual2).toMatchInlineSnapshot(`2020-01-01T00:00:00.000Z`);

    const actual3 = getDefaultRefDate(fakerCore);

    expect(actual3).toMatchInlineSnapshot(`2020-01-01T00:00:00.000Z`);

    const actual4 = getDefaultRefDate(fakerCore);

    expect(actual4).toMatchInlineSnapshot(`2020-01-01T00:00:00.000Z`);

    const actual5 = getDefaultRefDate(fakerCore);

    expect(actual5).toMatchInlineSnapshot(`2020-01-01T00:00:00.000Z`);
  });

  it('should support a ticking refDateSource', () => {
    const fakerCore = createFakerCore();
    let now = Date.UTC(2020, 0, 1);
    setDefaultRefDate(fakerCore, () => new Date((now += 1000)));

    const actual1 = getDefaultRefDate(fakerCore);

    expect(actual1).toBeInstanceOf(Date);
    expect(actual1).toMatchInlineSnapshot(`2020-01-01T00:00:01.000Z`);

    const actual2 = getDefaultRefDate(fakerCore);

    expect(actual2).toMatchInlineSnapshot(`2020-01-01T00:00:02.000Z`);

    const actual3 = getDefaultRefDate(fakerCore);

    expect(actual3).toMatchInlineSnapshot(`2020-01-01T00:00:03.000Z`);

    const actual4 = getDefaultRefDate(fakerCore);

    expect(actual4).toMatchInlineSnapshot(`2020-01-01T00:00:04.000Z`);

    const actual5 = getDefaultRefDate(fakerCore);

    expect(actual5).toMatchInlineSnapshot(`2020-01-01T00:00:05.000Z`);
  });

  it('should use the refDateSource when refDate is not provided (with function)', () => {
    const fakerCore = createFakerCore();
    setDefaultRefDate(fakerCore, () => new Date(Date.UTC(2020, 0, 1)));
    fakerCore.randomizer.seed(20200101);

    const actual1 = fakeDatePast(fakerCore);

    expect(actual1).toBeInstanceOf(Date);
    expect(actual1).toMatchInlineSnapshot(`2019-11-06T02:07:17.181Z`);

    fakerCore.randomizer.seed(20200101);

    const actual2 = fakeDatePast(fakerCore);

    expect(actual2).toMatchInlineSnapshot(`2019-11-06T02:07:17.181Z`);
  });

  it('should use the refDateSource when refDate is not provided (with value)', () => {
    const fakerCore = createFakerCore();
    setDefaultRefDate(fakerCore, new Date(Date.UTC(2020, 0, 1)));
    fakerCore.randomizer.seed(20200101);

    const actual1 = fakeDatePast(fakerCore);

    expect(actual1).toMatchInlineSnapshot(`2019-11-06T02:07:17.181Z`);

    fakerCore.randomizer.seed(20200101);

    const actual2 = fakeDatePast(fakerCore);

    expect(actual2).toMatchInlineSnapshot(`2019-11-06T02:07:17.181Z`);
  });

  it('should not use the refDateSource when refDate is provided (with function)', () => {
    const spy = vi.fn<() => Date>();
    const fakerCore = createFakerCore();
    setDefaultRefDate(fakerCore, spy);
    fakerCore.randomizer.seed(20200101);

    const actual1 = fakeDatePast(fakerCore, { refDate: Date.UTC(2020, 0, 1) });

    expect(actual1).toBeInstanceOf(Date);
    expect(actual1).toMatchInlineSnapshot(`2019-11-06T02:07:17.181Z`);

    fakerCore.randomizer.seed(20200101);

    const actual2 = fakeDatePast(fakerCore, { refDate: Date.UTC(2020, 0, 1) });

    expect(actual2).toMatchInlineSnapshot(`2019-11-06T02:07:17.181Z`);

    expect(spy).not.toHaveBeenCalled();
  });
});
