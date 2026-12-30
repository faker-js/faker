import national from './national';

export default national.map(
  (format) => `+62${format.replaceAll(/[() -]/g, '').slice(1)}`
);
