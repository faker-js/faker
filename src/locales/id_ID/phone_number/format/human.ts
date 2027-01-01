import national from './national';

export default national.flatMap((format) => {
  const local = format.startsWith('(')
    ? format.replaceAll(/[()]/g, '').replace(/####$/, ' ####')
    : format.replaceAll('-', ' ');

  return [`(+62) ${local.slice(1)}`, local];
});
