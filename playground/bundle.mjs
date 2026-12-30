// Bundles what runs in the browser: the playground, and the text field on the first page of press.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, resolve } from 'node:path';
import brishstack from '@brishstack/compiler/vite';
import { brishstackCss as css } from '@brishstack/css/vite';
import { build } from 'vite';

const root = import.meta.dirname;
const require = createRequire(import.meta.url);
const modules = join(root, '../node_modules/@brishstack');

/** The parts of a package that work in a browser, without those for other frameworks. */
const parts = (name) =>
  Object.keys(JSON.parse(readFileSync(join(modules, name, 'package.json'), 'utf8')).exports)
    .filter((part) => !/css|package\.json|internal|server|vite|cli|react|vue|solid|svelte|angular/.test(part))
    .map((part) => `@brishstack/${name}${part.slice(1)}`);
export const names = [...['js', 'signals', 'store', 'web', 'ui', 'primitives', 'router'].flatMap(parts), '@brishstack/icons/jsx'];

const virtual = {
  names: () => `export const names = ${JSON.stringify(names)};`,
  theme: () => `export default ${JSON.stringify(readFileSync(require.resolve('@brishstack/ui/theme.css'), 'utf8'))};`,
  libs: () =>
    `${names.map((name, at) => `import * as part${at} from '${name}';`).join('\n')}\nexport const libs = { ${names.map((name, at) => `'${name}': part${at}`).join(', ')} };`,
};
const own = {
  name: 'playground',
  enforce: 'pre',
  resolveId: (id) => (id.startsWith('virtual:') ? `\0${id}` : undefined),
  load: (id) => (id.startsWith('\0virtual:') ? virtual[id.slice(9)]() : undefined),
};

/**
 * Bundles one script, and gives its files by the names they have in the site. `style` stands in for `app.css`, and
 * `candidates` are classes that no file has.
 */
export async function bundle(input, { base, folder = 'assets/playground', style = join(root, 'app.css'), candidates, plugins = [], ...options }) {
  const { output } = await build({
    root,
    base,
    configFile: false,
    publicDir: false,
    logLevel: 'warn',
    plugins: [...plugins, own, brishstack(), css({ candidates })],
    define: { 'process.env.NODE_ENV': '"production"', ...options.define },
    // One copy of each package, also of those that are linked.
    resolve: {
      dedupe: names,
      alias: [
        { find: './app.css', replacement: style },
        { find: /^(?:node:)?(path|assert)$/, replacement: `${root}/node-parts/$1.js` },
      ],
    },
    build: {
      write: false,
      target: 'es2022',
      modulePreload: false,
      chunkSizeWarningLimit: 2000,
      rolldownOptions: {
        input: resolve(root, input),
        preserveEntrySignatures: 'exports-only',
        output: {
          entryFileNames: `${folder}/[name]-[hash].js`,
          chunkFileNames: `${folder}/[name]-[hash].js`,
          assetFileNames: `${folder}/[name]-[hash][extname]`,
          ...options.output,
        },
      },
    },
  });
  return output;
}

/** The script of the locked frame, in one piece. */
export const bundleFrame = (options, input = 'frame.ts') => bundle(input, { ...options, output: { codeSplitting: false, format: 'iife' } });
