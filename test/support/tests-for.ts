// oxlint-disable vitest/no-conditional-tests vitest/valid-title
import { beforeEach, describe, expect, it } from 'vitest';
import type { FakerCore, FakerOptions } from '../../src/core';
import { createFakerCore } from '../../src/core';
import { randomSeed } from '../../src/internal/seed';
import {
  collectExtraStackFrames,
  patchExtraStackFrames,
} from './extra-stack-frames';

// #region Constants

export const STATIC_SEEDS = [42, 1337, 1211];
const NON_SEEDED_BASED_RUN = 5;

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

const RANDOM_SEEDS = randomSeeds(NON_SEEDED_BASED_RUN);

// #endregion
// #region Types

/**
 * A small modular function, that takes a `FakerCore` as first argument.
 */
type SMFn = (fakerCore: FakerCore, ...args: never[]) => unknown;

/**
 * Collects the argument variations that are verified using snapshots.
 */
export interface SnapshotCapturer<TFn extends SMFn> {
  /**
   * Captures the result of calling the function with the given arguments as snapshot.
   *
   * @param name The unique name of this variant.
   * @param args The arguments to call the function with (excluding the `FakerCore`).
   */
  capture(name: string, ...args: ArgsOf<TFn>): this;

  /**
   * Same as `capture`, but calls the function multiple times in a row.
   *
   * @param name The unique name of this variant.
   * @param repetitions The number of times to call the function.
   * @param args The arguments to call the function with (excluding the `FakerCore`).
   */
  captureRepeated(
    name: string,
    repetitions: number,
    ...args: ArgsOf<TFn>
  ): this;
}

type ArgsOf<TFn extends SMFn> =
  Parameters<TFn> extends [FakerCore, ...infer TRest] ? TRest : never[];

/**
 * The options to configure the tests of a small modular function.
 */
export interface TestsForOptions<TFn extends SMFn> {
  /**
   * The options to create the `FakerCore` with, e.g. the locale data.
   * The randomizer and seed are controlled by `testsFor`.
   *
   * @default {}
   */
  fakerOptions?: Pick<FakerOptions, 'locale' | 'config'>;

  /**
   * Registers the variants to capture as snapshots.
   * They are run for each of the fixed snapshot seeds.
   *
   * @default undefined No snapshots are captured.
   */
  snapshots?: (registry: SnapshotCapturer<TFn>) => void;

  /**
   * Overrides the random seeds used by the `seeded` tests, e.g. to reproduce a failure.
   * Does not affect the seeds used for the snapshots.
   *
   * @default RANDOM_SEEDS Random seeds are generated automatically.
   */
  seeds?: number | number[];

  /**
   * Registers the custom tests. Is invoked once for each provided seed.
   * The randomizer of the given `fakerCore` is seeded before each test.
   *
   * @default undefined No seeded tests are registered.
   */
  seeded?: (fakerCore: FakerCore) => void;

  /**
   * Registers manual tests.
   * These tests create their own fakerCore instances to test specific scenarios.
   *
   * @default undefined No manual tests are registered.
   */
  manual?: () => void;
}

// #endregion
// #region testsForFactory

/**
 * Creates the test suite of a small modular function.
 *
 * - `snapshots`: runs every captured variant for each of the fixed seeds and compares the result to a snapshot.
 * - `seeded`: runs the test suite for a couple of random seeds.
 *
 * @param smf The small modular function to test.
 * @param options The options to configure the tests.
 * @param options.fakerOptions The options to create the `FakerCore` with, e.g. the locale data. The randomizer and seed are controlled by `testsFor`. Defaults to `{}`.
 * @param options.seeds Overrides the random seeds used by the `seeded` tests, e.g. to reproduce a failure. Does not affect the seeds used for the snapshots. Defaults to random seeds.
 * @param options.snapshots Registers the variants to capture as snapshots. They are run for each of the fixed seeds.
 * @param options.seeded Registers the custom tests. Is invoked once for each seed. The randomizer of the given `fakerCore` is seeded before each test.
 * @param options.manual Registers manual tests that create and use their own fakerCore instances.
 *
 * @example
 * // Method that relies on the randomizer only
 * testsFor(fakeDateBirthdate, {
 *   snapshots: (registry) => {
 *     registry.capture('with only refDate', { refDate });
 *   },
 *   seeded: (fakerCore) => {
 *     it('returns a random birthdate', () => {
 *       const actual = fakeDateBirthdate(fakerCore);
 *
 *       expect(actual).toBeInstanceOf(Date);
 *     });
 *   },
 * });
 * @example
 * // Methods that rely on locale data need it passed via `fakerOptions`
 * testsFor(fakeDateMonth, {
 *   fakerOptions: { locale: en },
 *   snapshots: (registry) => {
 *     registry.capture('noArgs').capture('with abbreviated = true', {
 *       abbreviated: true,
 *     });
 *   },
 *   seeded: (fakerCore) => {
 *     it('returns a month from the locale data', () => {
 *       const actual = fakeDateMonth(fakerCore);
 *
 *       expect(actual).toBeTypeOf('string');
 *       expect(fakerCore.locale.date.month.wide).toContain(actual);
 *     });
 *   },
 *   manual: () => {
 *     it('does something special', () => {
 *       const fakerCore = createFakerCore({ locale: en, randomizer: createFixedValueRandomizer(0) });
 *
 *       expect(fakerCore.locale.date.month.wide[0]).toBe(fakeDateMonth(fakerCore));
 *     });
 *   },
 * });
 */
export function testsFor<const TFn extends SMFn>(
  smf: TFn,
  options: TestsForOptions<TFn>
): void {
  const {
    fakerOptions = {},
    seeds = RANDOM_SEEDS,
    snapshots,
    seeded,
    manual,
  } = options;

  describe(smf.name, () => {
    // #region Snapshots
    if (snapshots != null) {
      describe('snapshots', () => {
        // #region Snapshots - collect
        const variants: Array<{
          name: string;
          repetitions: number;
          args: ArgsOf<TFn>;
          extraStackFrames: () => string[];
        }> = [];
        const names = new Set<string>();
        const register = (
          name: string,
          repetitions: number,
          args: ArgsOf<TFn>,
          extraStackFrames: () => string[]
        ): void => {
          expect(names.has(name), `${name} to be unique`).toBeFalsy();
          names.add(name);
          variants.push({ name, repetitions, args, extraStackFrames });
        };

        const capturer: SnapshotCapturer<TFn> = {
          capture(name, ...args) {
            const extraStackFrames = collectExtraStackFrames(
              `capture('${name}', `.length
            );
            register(name, 1, args, extraStackFrames);
            return capturer;
          },
          captureRepeated(name, repetitions, ...args) {
            const extraStackFrames = collectExtraStackFrames(
              `captureRepeated('${name}', ${repetitions}, `.length
            );
            register(name, repetitions, args, extraStackFrames);
            return capturer;
          },
        };
        snapshots(capturer);
        // #endregion

        // #region Snapshots - run
        describe.each(STATIC_SEEDS)('seed %i', (seed) => {
          const fakerCore = createFakerCore(fakerOptions);

          for (const {
            name,
            repetitions,
            args,
            extraStackFrames,
          } of variants) {
            it(name, () => {
              fakerCore.randomizer.seed(seed);
              for (let i = 0; i < repetitions; i++) {
                try {
                  expect(smf(fakerCore, ...(args as []))).toMatchSnapshot();
                } catch (error: unknown) {
                  throw patchExtraStackFrames(error, extraStackFrames);
                }
              }
            });
          }
        });
        // #endregion
      });
    }
    // #endregion

    // #region Seeded
    if (seeded != null) {
      describe.each([seeds].flat())('seed %i', (seed) => {
        const fakerCore = createFakerCore(fakerOptions);

        beforeEach(() => {
          fakerCore.randomizer.seed(seed);
        });

        seeded(fakerCore);
      });
    }
    // #endregion

    // #region Manual
    if (manual != null) {
      describe('manual', () => {
        manual();
      });
    }
    // #endregion
  });
}

// #endregion
