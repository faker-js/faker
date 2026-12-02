import areaCodes from '../area_code';
import mobile from './mobile';

export default [
  ...areaCodes
    .filter((code) => !code.startsWith('5'))
    .map((code) => `+90${code}#######`),
  ...mobile.map((format) => `+90${format.slice(1)}`),
];
