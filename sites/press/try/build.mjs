// Bundles draw.ts into the sample: press itself, its colours, and the runner of the playground.
import { mkdirSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { basename, dirname, join } from 'node:path';
import { bundle, bundleFrame } from '../../../playground/bundle.mjs';

const here = import.meta.dirname;
const press = realpathSync(join(here, '../../../node_modules/@brishstack/press'));
const shiki = dirname(createRequire(join(press, 'package.json')).resolve('shiki/package.json'));
const languages = ['ts', 'tsx', 'js', 'jsx', 'css', 'html', 'json', 'md', 'sh', 'yaml'];

/** What press takes from Node or loads whole, in a size for the browser. */
const parts = {
  'node:crypto': 'export const createHash = () => { let all = ""; return { update(text) { all += text; return this; }, digest: () => all }; };',
  'shiki/wasm': 'export default undefined;',
  'shiki/langs': `export const bundledLanguages = { ${languages.map((name) => `${name}: () => import(${JSON.stringify(`${shiki}/dist/langs/${name}.mjs`)})`).join(', ')} };`,
  'shiki/engine/oniguruma': `import { createJavaScriptRegexEngine } from ${JSON.stringify(`${shiki}/dist/engine-javascript.mjs`)};\nexport const createOnigurumaEngine = () => createJavaScriptRegexEngine({ forgiving: true });`,
};
const plugin = {
  name: 'press-in-the-browser',
  enforce: 'pre',
  resolveId: (id) => (id.startsWith('@press/') ? join(press, 'dist', id.slice(7)) : Object.hasOwn(parts, id) ? `\0press:${id}` : undefined),
  load: (id) => (id.startsWith('\0press:') ? parts[id.slice(7)] : undefined),
};

/** Writes it into the built sample. */
export async function buildTry(out) {
  const options = { base: '/sample/', folder: 'assets/try', candidates: new Set() };
  const frame = await bundleFrame(options);
  const files = await bundle(join(here, 'draw.ts'), {
    ...options,
    plugins: [plugin],
    define: { 'import.meta.env.FRAME': JSON.stringify(`./${basename(frame[0].fileName)}`) },
    output: { entryFileNames: 'assets/try/[name].js' },
  });
  rmSync(join(out, 'assets/try'), { recursive: true, force: true });
  mkdirSync(join(out, 'assets/try'));
  for (const file of [...frame, ...files]) if (!file.fileName.endsWith('.css')) writeFileSync(join(out, file.fileName), file.code ?? file.source);
}
