// https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_the_United_States
// Common US state passenger plate formats (e.g. California 1ABC234, ABC 123, ABC-1234).
export default [
  '{{helpers.fromRegExp([1-9][A-Z]{3}[0-9]{3})}}',
  '{{helpers.fromRegExp([A-Z]{3} [0-9]{3})}}',
  '{{helpers.fromRegExp([A-Z]{3}-[0-9]{4})}}',
];
