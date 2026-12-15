// Uses the UK (en_GB) VRM pattern for backwards compatibility.
// https://en.wikipedia.org/wiki/Vehicle_registration_plates_of_the_United_Kingdom
// Current format (since 2001): 2-letter memory tag (excludes I, Q, Z), 2-digit age identifier, 3 random letters (excludes I, Q).
export default ['{{helpers.fromRegExp([A-HJ-PR-Y]{2}[0-9]{2}[A-HJ-PR-Z]{3})}}'];
