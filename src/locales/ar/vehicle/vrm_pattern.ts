// The `ar` locale covers many countries, so this mixes plate formats from
// several Arabic-speaking countries instead of using a single country's.
// `helpers.fromRegExp` character classes are currently ASCII-only, so Arabic
// letters are picked with `helpers.arrayElement` instead.
//
// Egypt: https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_Egypt
// Plates (since 2008) use a restricted set of 17 Arabic letters to avoid
// visual confusion, with digits from 1 to 9 (no zero). Most governorates use
// 3 letters and 4 digits, Cairo uses 3 letters and 3 digits, and Giza uses
// 2 letters and 4 digits.
const egyptLetter =
  '{{helpers.arrayElement(["أ", "ب", "ج", "د", "ر", "س", "ص", "ط", "ع", "ف", "ق", "ل", "م", "ن", "ه", "و", "ي"])}}';

// Saudi Arabia:
// https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_Saudi_Arabia
// Standard plates have 4 digits (zero-padded) and 3 letters from a
// restricted set of 17 Arabic letters.
const saudiLetter =
  '{{helpers.arrayElement(["ا", "ب", "ح", "د", "ر", "س", "ص", "ط", "ع", "ق", "ك", "ل", "م", "ن", "ه", "و", "ى"])}}';

// Morocco: https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_Morocco
// Plates have a serial of up to 5 digits, one Arabic series letter, and a
// 1- or 2-digit regional code.
const moroccoLetter =
  '{{helpers.arrayElement(["أ", "ب", "د", "ه", "و", "ط", "ي", "ك", "ل", "م", "ن", "ص", "ف", "ر", "س"])}}';

const vrmPattern = [
  // Egypt
  `${egyptLetter} ${egyptLetter} ${egyptLetter} {{helpers.fromRegExp([1-9]{3})}}`,
  `${egyptLetter} ${egyptLetter} ${egyptLetter} {{helpers.fromRegExp([1-9]{4})}}`,
  `${egyptLetter} ${egyptLetter} {{helpers.fromRegExp([1-9]{4})}}`,
  // Saudi Arabia
  `{{helpers.fromRegExp([0-9]{4})}} ${saudiLetter} ${saudiLetter} ${saudiLetter}`,
  // United Arab Emirates (Dubai): a Latin code letter and up to 5 digits.
  // https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_the_United_Arab_Emirates
  '{{helpers.fromRegExp([A-Z] [1-9][0-9]{4})}}',
  // Jordan: private plates have a numeric prefix (1-49) and a serial of up
  // to 5 digits.
  // https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_Jordan
  '{{helpers.fromRegExp([1-4][0-9]-[1-9][0-9]{4})}}',
  // Morocco
  `{{helpers.fromRegExp([1-9][0-9]{4})}} | ${moroccoLetter} | {{helpers.fromRegExp([1-8][0-9])}}`,
  // Qatar: a plain serial of up to 6 digits (single digits are reserved).
  // https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_Qatar
  '{{helpers.fromRegExp([1-9][0-9]{4,5})}}',
];

export default vrmPattern;
