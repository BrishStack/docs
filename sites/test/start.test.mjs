// Follows the Start page of each package to the letter, in an empty folder: its files, and only the packages it installs,
// with what these bring along. So a page can neither forget a package nor name one too many.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { after, before, test } from 'node:test';
import { chromium } from 'playwright';
import { preview } from 'vite';

const sites = join(import.meta.dirname, '..');
const js = join(sites, '../../js');
const button = (page, name) => page.getByRole('button', { name, exact: true });

/** What a reader does at the end, and sees. */
const starts = {
  js: async (page) => {
    await button(page, '1 cups of tea').click();
    await button(page, '2 cups of tea').waitFor();
  },
  css: async (page) => {
    const style = await button(page, 'Add to the basket').evaluate((b) => [getComputedStyle(b).borderStyle, getComputedStyle(b).backgroundColor]);
    assert.notEqual(style[1], 'rgba(0, 0, 0, 0)');
    assert.equal(await page.locator('article').evaluate((card) => getComputedStyle(card).padding), '20px');
  },
  icons: async (page) => {
    assert.equal(await page.locator('bs-icon svg').count(), 2);
    assert.ok((await page.locator('bs-icon svg').first().boundingBox()).width >= 32);
  },
  'icons with js': async (page) => {
    assert.ok((await page.locator('main svg').boundingBox()).width >= 32);
  },
  primitives: async (page) => {
    await page.keyboard.press('Tab');
    await page.keyboard.press('Enter');
    await page.getByRole('dialog', { name: 'Send it now?' }).waitFor();
    await page.keyboard.press('Escape');
    await page.getByRole('dialog').waitFor({ state: 'hidden' });
    assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Send the order');
  },
  ui: async (page) => {
    assert.ok(await button(page, 'Send to nobody').isDisabled());
    await page.getByLabel('Name').fill('Nadia');
    assert.notEqual(await button(page, 'Send to Nadia').evaluate((b) => getComputedStyle(b).backgroundColor), 'rgba(0, 0, 0, 0)');
  },
  router: async (page) => {
    await page.evaluate(() => (window.stays = true));
    await page.getByRole('link', { name: 'Assam' }).click();
    await page.getByText('This is assam').waitFor();
    assert.equal(new URL(page.url()).pathname, '/teas/assam');
    assert.equal(await page.title(), 'A tea');
    await page.goBack();
    await page.getByText('Welcome').waitFor();
    assert.ok(await page.evaluate(() => window.stays), 'the page was loaded again');
  },
  editor: async (page) => {
    const note = page.getByRole('textbox', { name: 'Your note' });
    await note.click();
    await page.keyboard.type('# Tea');
    await page.keyboard.press('Enter');
    await page.keyboard.type('Hot water first.');
    await note.getByRole('heading', { name: 'Tea' }).waitFor();
    await page.reload();
    await note.getByRole('heading', { name: 'Tea' }).waitFor();
    await note.getByText('Hot water first.').waitFor();
  },
};
starts['router with js'] = starts.router;

let browser;
before(async () => (browser = await chromium.launch()));
after(() => browser?.close());

for (const [name, use] of Object.entries(starts))
  test(`the Start page of ${name} works as it is written`, { timeout: 60_000 }, async (t) => {
    const [site, withJs] = name.split(' with ');
    const read = (from) => readFileSync(from === 'js' ? join(js, 'docs/start.md') : join(sites, from, 'pages/start.md'), 'utf8');
    const [first, second] = read(site).split('## With `@brishstack/js`');
    const dir = realpathSync(mkdtempSync(join(tmpdir(), 'start-')));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    writeFileSync(join(dir, 'package.json'), '{ "name": "app", "type": "module" }');

    /** As npm does it: a package, and those it needs beside it. */
    const install = (id) => {
      if (existsSync(join(dir, 'node_modules', id))) return;
      const from = [join(sites, '../node_modules', id), join(js, 'node_modules', id)].find(existsSync);
      assert.ok(from, `${id} is not here`);
      mkdirSync(dirname(join(dir, 'node_modules', id)), { recursive: true });
      symlinkSync(realpathSync(from), join(dir, 'node_modules', id));
      if (id.startsWith('@brishstack/'))
        for (const other of Object.keys(JSON.parse(readFileSync(join(from, 'package.json'), 'utf8')).dependencies ?? {}))
          if (other.startsWith('@brishstack/')) install(other);
    };
    const packages = (text) => [...text.split('## 2. Install')[1].split('\n## ')[0].matchAll(/^npm install (?:--save-dev )?(.+)$/gm)].flatMap(([, list]) => list.split(' '));
    /** The first of each name: a second one shows another way. */
    const filesOf = (text) => new Map([...text.matchAll(/^```\w+ (\S+\.\w+)\n(.*?)^```$/gms)].reverse().map(([, file, code]) => [file, code]));

    // npm and Bun: the package alone, the rest comes by itself. pnpm and Yarn hide what comes along, so it is named there.
    const ways = (way) => [...first.matchAll(new RegExp(`^${way} (?:--save-dev |--dev )?(.+)$`, 'gm'))].flatMap(([, list]) => list.split(' ')).filter((id) => id.startsWith('@brishstack/') && id !== '@brishstack/compiler').sort();
    const main = site === 'js' ? '@brishstack/web' : `@brishstack/${site}`;
    const along = Object.keys(JSON.parse(readFileSync(join(sites, '../node_modules', main, 'package.json'), 'utf8')).dependencies ?? {});
    const ours = (list) => list.filter((id) => id.startsWith('@brishstack/') && id !== '@brishstack/compiler');
    assert.deepEqual([ours(packages(first)), ways('bun add')], [[main], [main]]);
    for (const way of ['pnpm add', 'yarn add']) assert.deepEqual(ways(way), [main, ...along].sort(), way);

    const app = withJs ? read('js') : first;
    for (const id of [...packages(app), ...(withJs ? packages(first) : [])]) install(id);
    const files = new Map([...filesOf(app), ...(withJs ? filesOf(second) : [])]);
    files.delete('tsconfig.json');
    for (const [file, code] of files) {
      mkdirSync(dirname(join(dir, file)), { recursive: true });
      writeFileSync(join(dir, file), code);
    }
    const run = (file, ...args) => execFileSync(process.execPath, [join(dir, 'node_modules', file), ...args], { cwd: dir, stdio: ['ignore', 'inherit', 'inherit'] });
    if (files.has('count.js')) assert.equal(execFileSync(process.execPath, ['count.js'], { cwd: dir, encoding: 'utf8' }), '1 cups\n2 cups\n');
    if (app.includes('npx bsui init')) run('@brishstack/ui/dist/cli/index.js', 'init');
    run('vite/bin/vite.js', 'build', '--logLevel', 'error');
    // The types come after that: an app runs without them.
    if (files.has('src/app.tsx')) {
      for (const id of ['@brishstack/tsconfig', 'typescript']) install(id);
      writeFileSync(join(dir, 'tsconfig.json'), filesOf(read('js')).get('tsconfig.json'));
      run('typescript/bin/tsc');
    }

    const server = await preview({ root: dir, configFile: false, logLevel: 'error', preview: { port: 0 } });
    t.after(() => server.close());
    const page = await browser.newPage();
    t.after(() => page.close());
    page.setDefaultTimeout(8000);
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(server.resolvedUrls.local[0]);
    await use(page);
    assert.deepEqual(errors, []);
  });

test('each package shows what can be added to it, by its right name and with its guide', () => {
  const pages = { js: join(js, 'docs/start.md'), press: join(js, '../press/docs/getting-started.md') };
  for (const site of ['js', 'css', 'icons', 'primitives', 'ui', 'router', 'press', 'editor']) {
    const text = readFileSync(pages[site] ?? join(sites, site, 'pages/start.md'), 'utf8').split('## Add what you need')[1]?.split('\n## ')[0];
    assert.ok(text, `${site} has no such list`);
    const rows = [...text.matchAll(/^\| .* \| `npm install (?:--save-dev )?([^`]+)` \| \[.*\]\((\S+)\) \|$/gm)];
    assert.ok(rows.length >= 3, site);
    for (const [, id, guide] of rows) {
      assert.notEqual(id, `@brishstack/${site}`);
      assert.ok([join(sites, '../node_modules', id), join(js, 'node_modules', id)].some(existsSync), `${site}: there is no ${id}`);
      assert.match(guide, /^(?:https:\/\/\w+\.brishstack\.com\/docs\/|store\.md$|#)/, `${site}: ${guide}`);
    }
  }
});
