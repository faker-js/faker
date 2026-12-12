import areaCodes from '../area_code';
import mobile from './mobile';

const international = [
  ...areaCodes
    .filter((code) => !code.startsWith('5'))
    .map((code) => `+90${code}#######`),
  ...mobile.map((format) => `+90${format.slice(1)}`),
];

export default international;
