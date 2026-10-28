/**
 * Generates a random seed.
 *
 * @internal
 */
export function randomSeed(): number {
  return Math.ceil(Math.random() * Number.MAX_SAFE_INTEGER);
}

/**
 * Generates an array of random seeds.
 *
 * @internal
 *
 * @param count The number of random seeds to generate.
 */
export function randomSeeds(count: number): number[] {
  return Array.from({ length: count }, () => randomSeed());
}
