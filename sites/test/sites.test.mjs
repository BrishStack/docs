// Tries every built site: `npm run sites -- build`, then `npm run test:sites`. BROWSER=webkit tries one browser only.
import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { after, before, describe, test } from 'node:test';
import { gzipSync } from 'node:zlib';
import * as playwright from 'playwright';
import { names } from '../kit/sites.ts';

const here = join(import.meta.dirname, '..');
const axe = readFileSync(join(here, '../node_modules/axe-core/axe.min.js'), 'utf8');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
const ready = names.filter((name) => existsSync(join(here, name, 'dist')));
const servers = new Map();

before(async () => {
  for (const name of ready) {
    const server = createServer((request, response) => {
      const path = decodeURIComponent(request.url.split('?')[0]).replace(/\/$/, '/index.html');
      try {
        const body = readFileSync(join(here, name, 'dist', path));
        response.setHeader('content-type', TYPES[extname(path)] ?? 'application/octet-stream');
        response.end(body);
      } catch {
        response.writeHead(404).end();
      }
    });
    await new Promise((done) => server.listen(0, '127.0.0.1', done));
    servers.set(name, server);
  }
});
after(() => servers.forEach((server) => server.close()));

for (const engine of process.env.BROWSER?.split(',') ?? ['chromium', 'firefox', 'webkit'])
  for (const name of ready)
    describe(`${name} in ${engine}`, () => {
      const pages = globSync('**/*.html', { cwd: join(here, name, 'dist'), exclude: ['assets/**'] })
        .filter((file) => file.endsWith('index.html'))
        .map((file) => `/${file.slice(0, -'index.html'.length)}`);
      let browser;
      before(async () => {
        browser = await playwright[engine].launch();
      });
      after(() => browser.close());

      async function open(path, options = {}) {
        const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, ...options });
        const page = await context.newPage();
        page.setDefaultTimeout(8000);
        page.errors = [];
        page.on('pageerror', ({ message }) => page.errors.push(message));
        page.scripts = [];
        page.on('response', async (response) => {
          if (/\/(?!example-|part-)[^/]*\.js$/.test(response.url())) page.scripts.push(await response.body().catch(() => ''));
        });
        await page.goto(`http://127.0.0.1:${servers.get(name).address().port}${path}`);
        return page;
      }
      const toEnd = async (page) => {
        await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
        await page.waitForFunction(() => document.querySelector('.rain').classList.contains('ready'));
      };

      for (const colorScheme of ['light', 'dark'])
        test(`every page works, can be read and fits, ${colorScheme}`, async () => {
          assert.ok(pages.length > 1);
          for (const path of pages) {
            // Without movement, so that every page is looked at in its last state.
            const page = await open(path, { colorScheme, reducedMotion: 'reduce', viewport: { width: 320, height: 700 } });
            await toEnd(page);
            const wide = await page.evaluate(() => document.documentElement.scrollWidth);
            assert.ok(wide <= 320, `${path} is ${wide} wide in a window of 320`);
            await page.setViewportSize({ width: 1280, height: 800 });
            const wrong = await page.evaluate(
              `${axe}; axe.run().then(({ violations }) => violations.map(({ id, nodes }) => id + ' ' + nodes[0].html))`,
            );
            assert.deepEqual(wrong, [], path);
            assert.deepEqual(page.errors, [], path);
            await page.context().close();
          }
        });

      test('the letters of the footer rise, and the rain stops when asked', async () => {
        const page = await open('/');
        const picture = () =>
          page.evaluate(() => {
            const canvas = document.querySelector('.rain canvas');
            const { data } = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height);
            // Clear blue stands in the letters only: the light behind them is pale.
            let strong = 0;
            let sum = 0;
            for (let i = 0; i < data.length; i += 16) {
              if (data[i + 3] > 240 && data[i + 2] - data[i] > 120) strong++;
              sum = (sum * 31 + data[i]) | 0;
            }
            return { strong, sum };
          });
        await toEnd(page);
        await page.waitForTimeout(2500);
        const { strong } = await picture();
        assert.ok(strong > 1000, `only ${strong} strong dots`);
        await page.getByRole('button', { name: 'Stop the rain' }).click();
        await page.mouse.move(5, 5);
        let last = await picture();
        for (let i = 0; i < 20; i++) {
          await page.waitForTimeout(600);
          const now = await picture();
          if (now.sum === last.sum) return;
          last = now;
        }
        assert.fail('it still moves');
      });

      test('without a script the page can be read, and the footer shows the name', async () => {
        const page = await open('/', { javaScriptEnabled: false });
        assert.ok(await page.locator('h1').isVisible());
        assert.ok(await page.locator('.rain .dry svg').isVisible());
      });

      test('a page loads at most 15 kB of script, live examples aside', async () => {
        const page = await open('/');
        await page.waitForTimeout(800);
        const size = page.scripts.reduce((sum, body) => sum + gzipSync(body).length, 0);
        assert.ok(size > 0 && size <= 15_000, `${size} bytes`);
      });
    });
