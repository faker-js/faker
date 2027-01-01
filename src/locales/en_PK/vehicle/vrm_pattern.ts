// https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_Pakistan
// Plates are issued per province; the letters I, O and U are not used.
// Numbers are issued from 001, so leading zeros are valid (e.g. BBS-001).
// Punjab cars since 2020: 3 letters and 3 digits (e.g. ABC 123).
// Punjab cars before 2020 (still common): 3 letters and 4 digits (e.g. LEA 1234).
// Sindh cars: 3 letters and 3 digits, issued in sequence from AAA-001 (e.g. BHX-123).
// Newer Sindh series have 4 letters and 3 digits (e.g. AABC 123).
// Khyber Pakhtunkhwa cars: 2 letters and 4 digits (e.g. AB 1234).
export default [
  '{{helpers.fromRegExp([A-HJ-NP-TV-Z]{2} [0-9]{4})}}',
  '{{helpers.fromRegExp([A-HJ-NP-TV-Z]{3} [0-9]{3})}}',
  '{{helpers.fromRegExp([A-HJ-NP-TV-Z]{3} [0-9]{4})}}',
  '{{helpers.fromRegExp([A-HJ-NP-TV-Z]{3}-[0-9]{3})}}',
  '{{helpers.fromRegExp([A-HJ-NP-TV-Z]{4} [0-9]{3})}}',
];
