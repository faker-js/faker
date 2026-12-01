import { expect } from 'vitest';

/**
 * Checks that the given address is a valid https address.
 *
 * An address is considered valid, if it:
 *
 * - is a string
 * - matches the given regular expression (defaults to `/^https:\/\//`)
 * - is a proper url
 *
 * There is a separate integretation test file for checking if the address is reachable.
 *
 * @param address The address to check.
 * @param regex The regular expression to match the address against. Defaults to /^https:\/\//.
 */
export function expectValidUrl(
  address: string,
  regex: RegExp = /^https:\/\//
): void {
  expect(address).toBeTypeOf('string');
  expect(address).toMatch(regex);
  expect(() => new URL(address)).not.toThrow();
}
