export const converterMap = [
  (d: Date) => d,
  (d: Date) => d.toISOString(),
  (d: Date) => d.valueOf(),
] as const;

export const refDate = '2021-02-21T17:09:15.711Z';
