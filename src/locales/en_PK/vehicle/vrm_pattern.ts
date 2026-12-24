// https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_Pakistan
// Plates are issued per province; the letters I, O and U are not used.
// Punjab cars since 2020: 3 letters and 3 digits (e.g. ABC 123).
// Sindh cars: 3 letters and 3 digits, issued in sequence from AAA-001 (e.g. BHX-123).
export default [
  '{{helpers.fromRegExp([A-HJ-NP-TV-Z]{3} [0-9]{3})}}',
  '{{helpers.fromRegExp([A-HJ-NP-TV-Z]{3}-[0-9]{3})}}',
];
