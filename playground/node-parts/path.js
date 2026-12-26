// The little of Node's `path` that the compiler uses. There are no folders here, only one file.
const last = (path) => path.split('/').pop();
export const basename = (path, end = '') => (end && path.endsWith(end) ? last(path).slice(0, -end.length) : last(path));
export const extname = (path) => /\.[^./]*$/.exec(path)?.[0] ?? '';
export const dirname = (path) => path.split('/').slice(0, -1).join('/') || '.';
export const resolve = (...paths) => paths.at(-1);
export const join = (...paths) => paths.join('/');
export const relative = (_from, to) => to;
export const isAbsolute = () => true;
export const sep = '/';
export default { basename, extname, dirname, resolve, join, relative, isAbsolute, sep };
