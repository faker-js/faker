/**
 * Returns the number of decimal places a number has.
 *
 * @param num The number to check.
 */
export function precision(num: number): number {
  const decimalPart = num.toString().split('.', 2)[1];
  if (decimalPart === undefined) {
    return 0;
  }

  return decimalPart.length;
}
