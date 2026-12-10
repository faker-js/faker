/**
 * Lazily collects the current call stack with an additional offset.
 *
 * Vitest's stacktraces only contain the stacktrace from inside `it(name, () => { here })`.
 * This method collects the location where the `it` block is created instead of executed.
 * The stack frames can then later be added to the error stack to provide a more accurate location.
 *
 * @param extraOffset The additional offset to add to the column numbers to account for the name of the test.
 */
export function collectExtraStackFrames(
  extraOffset: number = 0
): () => string[] {
  const stack = new Error('collect').stack;
  if (stack == null) {
    return () => [];
  }

  return () =>
    stack
      .split('\n')
      .map((e) => e.replaceAll('\\', '/')) // Windows to Linux paths
      .filter((e) => e.includes('/test/')) // exclude node_modules
      .filter((e) => !e.includes('/test/support/')) // exclude this file
      .map((e) =>
        e.replace(/:(\d+)$/, (_, column: string) => `:${+column + extraOffset}`)
      );
}

/**
 * Modifies the error stack to include the given additional stack frames after the last occurrence of this file.
 *
 * @param error The error to modify.
 * @param extraStackFrames The additional stack frames to add.
 */
export function patchExtraStackFrames(
  error: unknown,
  extraStackFrames: () => string[]
): unknown {
  if (error instanceof Error && error.stack != null) {
    const stack = error.stack.split('\n');
    const index = stack.findLastIndex((e) =>
      e
        .replaceAll('\\', '/') // Windows to Linux paths
        .includes('/test/support/')
    );
    stack.splice(index + 1, 0, ...extraStackFrames());
    error.stack = stack.join('\n');
  }

  return error;
}
