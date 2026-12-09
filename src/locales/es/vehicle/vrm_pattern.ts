// https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_Spain
// Current format (since 2000): 4 digits followed by 3 consonants (excludes vowels A, E, I, O, U as well as Ñ and Q).
export default ['{{helpers.fromRegExp([0-9]{4} [BCDFGHJKLMNPRSTVWXYZ]{3})}}'];
