import mobile from './mobile';
import national from './national';

export default [
  ...national,
  ...mobile.map((format) => `${format.slice(0, 4)}.###.###`),
];
