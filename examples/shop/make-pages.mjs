// Makes the shop as finished pages, for a site that only has files: `node make-pages.mjs [folder] [address]`.
// Orders then go nowhere. The docs use this to show the shop.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const root = import.meta.dirname;
const out = resolve(process.argv[2] ?? join(root, 'dist/pages'));
const base = process.argv[3] ?? '/';
const parts = join(root, 'dist/pages-server');
const shared = { root, base, mode: 'pages', logLevel: 'warn' };
await build({ ...shared, build: { outDir: out, emptyOutDir: true } });
await build({ ...shared, build: { ssr: 'src/server.tsx', outDir: parts, emptyOutDir: true } });

const { draw, addresses } = await import(pathToFileURL(join(parts, 'server.js')).href);
const template = readFileSync(join(out, 'index.html'), 'utf8');
for (const address of addresses) {
  const page = await draw(base.replace(/\/$/, '') + address);
  if (page.code !== 200) throw new Error(`${address} answered ${page.code}`);
  const folder = join(out, address);
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, 'index.html'), template.replace(/<!--(title|about|app|data)-->/g, (_, place) => page[place]));
}
rmSync(parts, { recursive: true });
