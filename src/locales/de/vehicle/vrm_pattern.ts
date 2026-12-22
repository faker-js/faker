// https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_Germany
// Standard format: district code (Unterscheidungszeichen), 1-2 letters (excluding H, K, N, S to avoid banned combinations), and 1-4 digits without leading zeros.
export default [
  '{{helpers.arrayElement(["B", "M", "HH", "K", "F", "S", "D", "DD", "DO", "E", "H", "HB", "L", "N", "DU", "BN", "W", "MA", "KA", "WI"])}}-{{helpers.fromRegExp([A-GI-JL-MO-RT-Z]{1,2} [1-9][0-9]{0,3})}}',
];
