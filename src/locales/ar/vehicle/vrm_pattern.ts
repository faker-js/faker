// https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_Egypt
// Egyptian plates (since 2008) use a restricted set of 17 Arabic letters to
// avoid visual confusion, with digits from 1 to 9 (no zero). Most
// governorates use 3 letters and 4 digits, Cairo uses 3 letters and 3 digits,
// and Giza uses 2 letters and 4 digits.
// `helpers.fromRegExp` character classes are currently ASCII-only, so the
// letters are picked with `helpers.arrayElement` instead.
export default [
  '{{helpers.arrayElement(["أ", "ب", "ج", "د", "ر", "س", "ص", "ط", "ع", "ف", "ق", "ل", "م", "ن", "ه", "و", "ي"])}} {{helpers.arrayElement(["أ", "ب", "ج", "د", "ر", "س", "ص", "ط", "ع", "ف", "ق", "ل", "م", "ن", "ه", "و", "ي"])}} {{helpers.arrayElement(["أ", "ب", "ج", "د", "ر", "س", "ص", "ط", "ع", "ف", "ق", "ل", "م", "ن", "ه", "و", "ي"])}} {{helpers.fromRegExp([1-9]{3})}}',
  '{{helpers.arrayElement(["أ", "ب", "ج", "د", "ر", "س", "ص", "ط", "ع", "ف", "ق", "ل", "م", "ن", "ه", "و", "ي"])}} {{helpers.arrayElement(["أ", "ب", "ج", "د", "ر", "س", "ص", "ط", "ع", "ف", "ق", "ل", "م", "ن", "ه", "و", "ي"])}} {{helpers.arrayElement(["أ", "ب", "ج", "د", "ر", "س", "ص", "ط", "ع", "ف", "ق", "ل", "م", "ن", "ه", "و", "ي"])}} {{helpers.fromRegExp([1-9]{4})}}',
  '{{helpers.arrayElement(["أ", "ب", "ج", "د", "ر", "س", "ص", "ط", "ع", "ف", "ق", "ل", "م", "ن", "ه", "و", "ي"])}} {{helpers.arrayElement(["أ", "ب", "ج", "د", "ر", "س", "ص", "ط", "ع", "ف", "ق", "ل", "م", "ن", "ه", "و", "ي"])}} {{helpers.fromRegExp([1-9]{4})}}',
];
