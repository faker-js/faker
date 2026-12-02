// Mobile and MVNO destination codes from Turkey's ITU numbering plan.
// https://www.itu.int/dms_pub/itu-t/oth/02/02/T02020000D60002PDFE.pdf
const mobilePrefixes = [
  '501',
  '505',
  '506',
  '507',
  '510',
  '516',
  '524',
  '53#',
  '54#',
  '551',
  '552',
  '553',
  '554',
  '555',
  '559',
];

export default mobilePrefixes.map((prefix) => `0${prefix}#######`);
