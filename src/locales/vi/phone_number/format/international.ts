import national from './national';

export default national.map(
  (format) => `+84${format.slice(1).replaceAll(' ', '')}`
);
