// Runs the sites: `npm run sites -- dev css`, `build css`, `preview css`. `build` without a name builds all.
import { spawnSync } from 'node:child_process';
import { cpSync, existsSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { names, sites } from './kit/sites.ts';

const here = import.meta.dirname;
const [command, ...chosen] = process.argv.slice(2);
const ready = names.filter((name) => existsSync(join(here, name, 'press.config.ts')));
const wrong = chosen.find((name) => !ready.includes(name));
if (!['dev', 'build', 'preview'].includes(command) || wrong || (command !== 'build' && chosen.length !== 1)) {
  console.error(`Use: npm run sites -- dev|build|preview <site>. There are: ${ready.join(', ')}`);
  process.exit(1);
}

const bspress = join(here, '../node_modules/@brishstack/press/dist/cli.js');
const run = (args, cwd) => {
  const { status, signal, error } = spawnSync(process.execPath, args, { cwd, stdio: 'inherit' });
  if (error) throw error;
  if (status) process.exit(status);
  if (signal && command === 'build') process.exit(1);
};

for (const name of chosen.length ? chosen : ready) {
  const siteDir = join(here, name);
  const options = command === 'build' ? ['--check'] : ['--port', String(sites[name][1])];
  // Some pages are written by a script, out of the package itself.
  const make = join(siteDir, 'make.mjs');
  if (command !== 'preview' && existsSync(make)) await import(pathToFileURL(make).href);
  // The playground changes what press wrote, and press does not touch files that changed.
  if (command === 'build' && name === 'docs') rmSync(join(siteDir, 'dist'), { recursive: true, force: true });
  const missing = join(siteDir, 'dist/404.html');
  if (command === 'build') rmSync(missing, { force: true });
  run([bspress, command, ...options], siteDir);
  if (command !== 'build') continue;
  cpSync(join(here, 'kit/not-found.js'), join(siteDir, 'dist/assets/not-found.js'));
  writeFileSync(missing, readFileSync(missing, 'utf8').replace('</body>', '<script type="module" src="/assets/not-found.js"></script></body>'));
  if (name === 'docs') {
    const out = join(siteDir, 'dist');
    const style = join(siteDir, 'playground.css');
    run([join(here, '../playground/build.mjs'), out, ...(existsSync(style) ? [style] : [])], siteDir);
    const makeDock = join(siteDir, 'make-dock.mjs');
    if (existsSync(makeDock)) run([makeDock], siteDir);
    // The example apps, to try beside their page. The shop is made as finished pages, since there is no server here.
    const examples = join(here, '../examples');
    const app = (name) => join(out, 'examples', name);
    const vite = join(here, '../node_modules/vite/bin/vite.js');
    for (const name of ['dashboard', 'admin'])
      run([vite, 'build', '--base', `/examples/${name}/`, '--outDir', app(name), '--emptyOutDir', '--logLevel', 'warn'], join(examples, name));
    run([join(examples, 'shop/make-pages.mjs'), app('shop'), '/examples/shop/'], siteDir);
  }
  // The theme builder is an app of its own. It comes along as it is.
  if (name === 'ui') {
    const builderDist = join(here, '../../ui/builder/dist');
    if (existsSync(builderDist)) {
      const dest = join(siteDir, 'dist/builder');
      rmSync(dest, { recursive: true, force: true });
      cpSync(builderDist, dest, { recursive: true });
    } else {
      console.warn(`Warning: ${builderDist} not found; skipping /builder copy for ui.`);
    }
  }
  if (name === 'js') {
    const { buildTry } = await import('./js/try/build.mjs');
    await buildTry(join(siteDir, 'dist'));
  }
  // The small site in the frame on the first page of press.
  if (name === 'press') {
    const sampleDist = join(siteDir, 'sample/dist');
    if (existsSync(sampleDist)) {
      const dest = join(siteDir, 'dist/sample');
      rmSync(dest, { recursive: true, force: true });
      cpSync(sampleDist, dest, { recursive: true });
      const { buildTry } = await import('./press/try/build.mjs');
      await buildTry(dest);
    } else {
      console.warn(`Warning: ${sampleDist} not found; skipping /sample copy for press.`);
    }
  }
}
// The docs find the pages of all sites, so this comes when all are built.
if (command === 'build' && (!chosen.length || chosen.includes('docs'))) run([join(here, 'docs/make-search.mjs')], here);
