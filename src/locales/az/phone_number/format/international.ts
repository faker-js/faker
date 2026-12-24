import mobile from './mobile';

export default [
  '+99412#######',
  ...mobile.map((format) => `+994${format.slice(1)}`),
];
