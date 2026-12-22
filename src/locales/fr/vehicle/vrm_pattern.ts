// https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_France
// Current SIV format (since 2009): AA-123-AA; excludes I, O, and U.
export default [
  '{{helpers.fromRegExp([A-HJ-NP-TV-Z]{2}-[0-9]{3}-[A-HJ-NP-TV-Z]{2})}}',
];
