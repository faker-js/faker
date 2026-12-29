/**
 * Sets a property on the target object with the given key and value.
 *
 * @internal
 *
 * @param target The target object on which to set the property.
 * @param key The key of the property to set.
 * @param value The value to set for the property.
 *
 * @since 11.0.0
 */
export function setProperty(
  target: Record<string, unknown>,
  key: string,
  value: unknown
): void {
  Object.defineProperty(target, key, {
    value,
    writable: true,
    enumerable: true,
    configurable: true,
  });
}
