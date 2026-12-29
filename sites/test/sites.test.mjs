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
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.md': 'text/plain; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};
const ready = names.filter((name) => existsSync(join(here, name, 'dist')));
const servers = new Map();

before(async () => {
  assert.ok(ready.length > 0, 'No built sites found. Run `npm run sites -- build` first.');
  for (const name of ready) {
    const root = join(here, name, 'dist');
    const server = createServer((request, response) => {
      const rawPath = decodeURIComponent(request.url.split('?')[0]);
      const candidates = rawPath.endsWith('/')
        ? [`${rawPath}index.html`]
        : extname(rawPath)
          ? [rawPath]
          : [rawPath, `${rawPath}/index.html`, `${rawPath}.html`];
      for (const candidate of candidates) {
        try {
          const body = readFileSync(join(root, candidate));
          response.setHeader('content-type', TYPES[extname(candidate)] ?? 'application/octet-stream');
          response.end(body);
          return;
        } catch {}
      }
      response.writeHead(404).end();
    });
    await new Promise((done) => server.listen(0, '127.0.0.1', done));
    servers.set(name, server);
  }
});
after(() => servers.forEach((server) => server.close()));

for (const engine of process.env.BROWSER?.split(',') ?? ['chromium', 'firefox', 'webkit'])
  for (const name of ready)
    describe(`${name} in ${engine}`, () => {
      const pages = globSync('**/*.html', { cwd: join(here, name, 'dist'), exclude: ['assets/**', 'builder/**', 'sample/**'] })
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
        // Chromium at times leaves out the fade between two pages, and says so. The page itself is right.
        page.on('pageerror', ({ message }) => /^Transition was aborted.*ViewTransition opt-in disabled$/.test(message) || page.errors.push(message));
        page.on('console', (message) => {
          // Safari does not load links ahead without HTTPS, and this server has none.
          // Firefox tells when a page moves on in a tab that is not in front.
          if (message.type() === 'error' && !/^Prefetch request denied|Skipped ViewTransition/.test(message.text())) page.errors.push(message.text());
        });
        page.scripts = [];
        page.on('response', async (response) => {
          if (response.request().frame() === page.mainFrame() && /\/(?!example-|part-)[^/]*\.js$/.test(response.url()))
            page.scripts.push({ url: response.url(), body: await response.body().catch(() => '') });
        });
        await page.goto(`http://127.0.0.1:${servers.get(name).address().port}${path}`);
        return page;
      }
      const toEnd = async (page, waitForRain = true) => {
        await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
        if (waitForRain) await page.waitForFunction(() => document.querySelector('.rain')?.classList.contains('ready'));
      };

      for (const colorScheme of ['light', 'dark'])
        test(`every page works, can be read and fits, ${colorScheme}`, async () => {
          assert.ok(pages.length > 1);
          for (const path of pages) {
            // Without movement, so that every page is looked at in its last state.
            const page = await open(path, { colorScheme, reducedMotion: 'reduce', viewport: { width: 320, height: 700 } });
            const hasFooter = !(name === 'docs' && path.endsWith('/playground/'));
            const isFront = /^\/(bn\/)?$/.test(path);
            await toEnd(page, isFront);
            assert.ok(await page.locator('header').isVisible(), `${path} missing header`);
            if (hasFooter) {
              assert.ok(await page.locator('footer.foot').isVisible(), `${path} missing footer`);
              assert.equal(await page.locator('.rain').isVisible(), isFront, `${path}: the rain is for front pages only`);
            }
            const wide = await page.evaluate(() => document.documentElement.scrollWidth);
            assert.ok(wide <= 320, `${path} is ${wide} wide in a window of 320`);
            await page.setViewportSize({ width: 1280, height: 800 });
            await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
            // Known WAI-ARIA / live-demo overlaps on two package-owned guide pages:
            // - tree-view: a treeitem's aria-label names the branch, not its nested children (see primitives/test/browser/widgets4.test.tsx).
            // - pagination: the live <Pagination> demo defaults to aria-label="Pages", matching Press's sidebar nav.
            const axeRules =
              path === '/docs/tree-view/'
                ? { 'label-content-name-mismatch': { enabled: false } }
                : path === '/docs/pagination/'
                  ? { 'landmark-unique': { enabled: false } }
                  : undefined;
            const axeOptions = axeRules ? { rules: axeRules } : {};
            const wrong = await page.evaluate(
              `${axe}; axe.run({ exclude: ['iframe'] }, ${JSON.stringify(axeOptions)}).then(({ violations }) => violations.map(({ id, nodes }) => id + ' ' + nodes[0].html))`,
            );
            assert.deepEqual(wrong, [], path);
            assert.deepEqual(page.errors, [], path);
            await page.context().close();
          }
        });

      test('the way to a front page and out of it needs no reload, and only the front page has the rain', async () => {
        const page = await open('/');
        await page.evaluate(() => (window.stays = true));
        const rain = async (is) => {
          await page.waitForFunction((is) => document.querySelector('.rain.ready').checkVisibility() === is && Boolean(document.querySelector('main .guide:not(.front)')) !== is, is);
          assert.ok(await page.evaluate(() => window.stays), 'the page was loaded again');
          assert.deepEqual(page.errors, []);
        };
        await rain(true);
        await page.locator('.top-nav a').first().click();
        await rain(false);
        await page.locator('a.brand').click();
        await rain(true);
        await page.goBack();
        await rain(false);
        await page.goForward();
        await rain(true);
      });

      // The home page of the docs has the button of the rain in its settings.
      if (name !== 'docs') test('the letters of the footer rise, and the rain stops when asked', async () => {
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
          if (now.sum === last.sum) {
            assert.deepEqual(page.errors, []);
            return;
          }
          last = now;
        }
        assert.fail('it still moves');
      });

      if (name === 'css')
        test('a class is found, shown large, changed for another and copied', async () => {
          const page = await open('/docs/classes/?find=border-radius');
          await page.evaluate(() => {
            navigator.clipboard.writeText = async (text) => {
              window.copied = text;
            };
          });
          const gap = await page.locator('.finder').evaluate((finder) => finder.getBoundingClientRect().top - finder.parentElement.getBoundingClientRect().top);
          assert.ok(gap < 40, `the search field stands ${gap} px below its place`);
          const corner = (scope) => page.locator(`${scope} .stage div div`).evaluate((box) => getComputedStyle(box).borderTopLeftRadius);
          await page.getByRole('button', { name: 'rounded-2xl', exact: true }).click();
          assert.equal(await corner('dialog'), '16px');
          await page.locator('dialog').getByRole('button', { name: 'rounded-3xl', exact: true }).click();
          await page.waitForFunction(() => getComputedStyle(document.querySelector('dialog .stage div div')).borderTopLeftRadius === '24px');
          await page.getByRole('button', { name: 'Copy', exact: true }).click();
          assert.equal(await page.evaluate(() => window.copied), 'rounded-3xl');
          await page.keyboard.press('Escape');
          await page.getByRole('searchbox', { name: 'Find a class' }).fill('p-4');
          await page.waitForURL(/\?find=p-4$/);
          await page.getByRole('button', { name: 'p-4', exact: true }).waitFor();
          assert.deepEqual(page.errors, []);
        });

      if (name === 'docs') {
        const scene = (page) => page.waitForFunction(() => document.querySelector('.rain').scene);
        const cat = (page) => page.evaluate(() => document.querySelectorAll('.mice-canvas, .cat-back-canvas').length);

        test('the cat and the mice hunt for five minutes, and stand still when the rain does', async () => {
          const page = await open('/');
          await scene(page);
          const { bad, caught } = await page.evaluate(() => {
            const { step, view, brain, state } = document.querySelector('.rain').scene;
            let bad = 0;
            for (let i = 0; i < 60 * 300; i++) {
              step(1 / 60);
              const { mice, wide } = view();
              if (!(brain.x > 0 && brain.x < wide) || mice.some(({ x, d }) => !Number.isFinite(x + d))) bad++;
            }
            return { bad, caught: state.caught };
          });
          assert.equal(bad, 0);
          assert.ok(caught > 0, 'no mouse was caught');
          await page.evaluate(() => document.querySelector('[data-rain-toggle]').click());
          await page.waitForFunction(() => document.querySelector('.rain').scene.state.paused);
          assert.deepEqual(page.errors, []);
        });

        test('the cat stays on the home page, and the dock works after coming back, all without a reload', async () => {
          const page = await open('/start/', { colorScheme: 'light' });
          await page.evaluate(() => (window.stays = true));
          const away = () => page.waitForFunction(() => !document.querySelector('.front-docs-minimal') && !document.querySelector('.mice-canvas') && !document.querySelector('.rain').checkVisibility());
          const button = page.locator('[data-theme-button]');
          const theme = () => page.evaluate(() => document.documentElement.dataset.theme);
          assert.equal(await cat(page), 0);
          // The first time from another page, and then one more time.
          for (const time of [1, 2]) {
            await page.locator('a.brand').click();
            await scene(page);
            assert.equal(await cat(page), 2);
            await page.locator('[data-dock-app=settings]').click();
            await page.locator('.mac-win.is-open').waitFor();
            assert.equal(await page.locator('.mac-theme-menu').count(), 1);
            await button.click();
            await page.locator(`[data-theme-pick=${time === 1 ? 'dark' : 'system'}]`).click();
            await page.keyboard.press('/');
            await page.locator('.press-search input').fill('doctor');
            await page.locator('.spot-hit').first().waitFor();
            await page.keyboard.press('Escape');
            if (time === 1) await page.locator('.top-nav a').first().click();
            else await page.goBack();
            await away();
            // The header is that of a guide again: the button goes round, and the search finds guides.
            assert.equal(await page.locator('.mac-theme-menu').count(), 0);
            assert.equal(await theme(), time === 1 ? 'dark' : 'device');
            await button.click();
            assert.equal(await theme(), time === 1 ? 'device' : 'light');
            await page.keyboard.press('/');
            await page.locator('.press-search input').fill('ui button');
            await page.locator('.press-search .hit').first().waitFor();
            assert.equal(await page.locator('.spot-hit').count(), 0);
            await page.keyboard.press('Escape');
          }
          // The kept page takes the language of the reader.
          await page.goto(new URL('/', page.url()).href);
          await scene(page);
          await page.evaluate(() => (window.stays = true));
          await page.locator('.top-nav a').first().click();
          await away();
          await page.locator('header .tools details.menu > summary').click();
          await page.locator('header a[hreflang=bn]').click();
          await page.waitForFunction(() => document.documentElement.lang === 'bn');
          await page.locator('a.brand').click();
          await scene(page);
          assert.equal(await page.locator('[data-action-slot=start] a').getAttribute('href'), '/bn/start/');
          assert.equal(await page.locator('[data-action-slot=start] .mac-tip').textContent(), 'শুরু করুন →');
          assert.ok(await page.evaluate(() => window.stays));
          assert.deepEqual(page.errors, []);
        });

        test('the playground opens by a link, also after going back, and the buttons of the header work once', async () => {
          const page = await open('/project/');
          // It has no live example. The next page has one, and brings its script along.
          await page.locator('nav.side a[href="/start/"]:visible').first().click();
          await page.locator('[data-live] > *').first().waitFor();
          const looks = () => page.evaluate(() => document.documentElement.dataset.theme);
          const seen = [];
          for (let i = 0; i < 3; i++) {
            await page.locator('header button').last().click();
            seen.push(await looks());
          }
          assert.deepEqual(seen, ['light', 'dark', 'device']);
          for (let i = 0; i < 2; i++) {
            await page.locator('header nav a[href="/playground/"]:visible').first().click();
            await page.locator('#playground button').first().waitFor();
            assert.ok(await page.locator('footer.foot').isHidden());
            await page.goBack();
            await page.waitForURL('**/start/');
            await page.locator('main h1', { hasText: 'Start with' }).waitFor();
            assert.ok(!(await page.locator('footer.foot').evaluate((foot) => foot.hidden)));
          }
          assert.deepEqual(page.errors, []);
        });

        test('the search finds pages of all sites, and says which site they are on', async () => {
          const page = await open('/start/');
          await page.keyboard.press('/');
          const first = async (words) => {
            await page.locator('.press-search input').fill(words);
            const hit = page.locator('.press-search .hit').first();
            await hit.locator('b', { hasText: / · / }).waitFor();
            return [await hit.locator('b').textContent(), await hit.getAttribute('href')];
          };
          assert.deepEqual(await first('ui button'), ['Button · ui', 'http://localhost:4436/docs/button/']);
          assert.deepEqual(await first('from tailwind css'), ['Coming from Tailwind · css', 'http://localhost:4432/docs/from-tailwind/']);
          // A message of js leads to what it means.
          await page.locator('.press-search input').fill('Maximum update depth');
          await page.locator('.press-search .hit[href*=":4433/docs/errors/"]').first().waitFor();
          // Our own pages are still there.
          await page.locator('.press-search input').fill('order desk');
          await page.locator('.press-search .hit', { hasText: 'Build an order desk' }).first().waitFor();
          assert.deepEqual(page.errors, []);
        });

        test('in Bangla the whole frame of the page is in Bangla, and the links stay in it', async () => {
          const page = await open('/bn/start/');
          const { left, english } = await page.evaluate(() => {
            const all = [...document.querySelectorAll('header a, footer a, nav.side a, .crumbs a')];
            const ours = all.filter((a) => a.port === location.port || a.port === '4431');
            // Every address of the docs, but those of the other languages.
            const left = ours.filter((a) => !a.hreflang && !a.pathname.startsWith('/bn/')).map((a) => a.getAttribute('href'));
            const words = [...document.querySelectorAll('.press-notice, .top-nav a, .foot h2, .foot-own p:not(.foot-logo), .foot nav a:not([data-cloud]), .pour p, .family small')];
            return { left, english: words.map((each) => each.textContent).filter((text) => !/[\u0980-\u09ff]/.test(text) && text.trim().split(/\s+/).length > 2) };
          });
          assert.deepEqual(left, []);
          assert.deepEqual(english, []);
          await page.locator('header nav a[href="/bn/packages/"]').click();
          await page.locator('main h1', { hasText: 'কোন package-টা নেবেন' }).waitFor();
          await page.keyboard.press('/');
          await page.locator('.press-search input').fill('ছোট app');
          await page.locator('.press-search .hit[href="/bn/start/"]').first().waitFor();
          await page.locator('.press-search input').fill('ui button');
          await page.locator('.press-search .hit', { hasText: 'Button · ui' }).first().waitFor();
          await page.keyboard.press('Escape');
          await page.locator('a.brand').click();
          await scene(page);
          assert.equal(await cat(page), 2);
          assert.equal(await page.locator('[data-action-slot=start] a').getAttribute('href'), '/bn/start/');
          assert.deepEqual(page.errors, []);
        });

        test('the theme button of the home page only opens its menu, and the choice there is kept', async () => {
          const page = await open('/', { colorScheme: 'light' });
          const theme = () => page.evaluate(() => [document.documentElement.dataset.theme, localStorage.getItem('press-theme')]);
          const button = page.locator('[data-theme-button]');
          const menu = page.locator('.mac-theme-menu.open');
          const before = await theme();
          await button.click();
          await menu.waitFor();
          assert.deepEqual(await theme(), before);
          await button.click();
          await menu.waitFor({ state: 'detached' });
          assert.deepEqual(await theme(), before);
          await button.click();
          await page.locator('[data-theme-pick=dark]').click();
          assert.deepEqual(await theme(), ['dark', 'dark']);
          await page.reload();
          await page.waitForFunction(() => window.__macos);
          assert.deepEqual(await theme(), ['dark', 'dark']);
          await page.goto(new URL('/start/', page.url()).href);
          assert.deepEqual(await theme(), ['dark', 'dark']);
          assert.deepEqual(page.errors, []);
        });

        test('the icons of the dock follow the size in the settings, also after a hover', async () => {
          const page = await open('/');
          await scene(page);
          const sizes = () => page.evaluate(() => [...new Set([...document.querySelectorAll('.mac-app')].map((icon) => icon.offsetWidth))]);
          await page.locator('.mac-app').first().hover();
          await page.waitForFunction(() => document.querySelector('.mac-app').offsetWidth > 55);
          await page.mouse.move(5, 300);
          await page.waitForFunction(() => document.querySelector('.mac-app').offsetWidth === 48);
          await page.evaluate(() => {
            window.__macos.openWindow('settings', { instant: true });
            document.querySelector('[data-os-tab=desktop]').click();
          });
          await page.locator('#osDockSize').fill('58');
          assert.deepEqual(await sizes(), [58]);
          await page.locator('#osResetBtn').click();
          assert.deepEqual(await sizes(), [48]);
        });

        test('every guide is written in Bangla too', () => {
          const home = join(here, 'docs/home');
          const guides = globSync('**/*.md', { cwd: home, exclude: ['bn/**'] }).sort();
          assert.deepEqual(globSync('**/*.md', { cwd: join(home, 'bn') }).sort(), guides);
          // The texts in the live examples too, not only those around them.
          const live = (file) => readFileSync(join(home, file), 'utf8').match(/^```tsx[^\n]* live[\s\S]*?^```$/gm) ?? [];
          for (const guide of guides) for (const code of live(`bn/${guide}`)) assert.match(code, /[\u0980-\u09ff]|from=final/, guide);
          // Terms stay as developers write them: server, not সার্ভার.
          const terms = /সার্ভার|ব্রাউজার|পেজ|বাটন|প্যাকেজ|কম্পোনেন্ট|ডিজাইন|থিম|এরর|লিংক|ফাইল|ক্লাস|আইকন|সেটিং|ফোল্ডার|ভার্সন|টেস্ট|আটকানো page/;
          for (const file of [...guides.map((guide) => `home/bn/${guide}`), 'dock-bn.js', 'press.config.ts']) assert.doesNotMatch(readFileSync(join(here, 'docs', file), 'utf8'), terms, file);
        });

        test('the windows of the dock are in Bangla, and in English again after a change', async () => {
          const page = await open('/bn/');
          await scene(page);
          /** Sentences without a word of Bangla in them. Terms stay in English, and a term is not longer than four words. */
          const english = () =>
            page.evaluate(() => {
              const found = [];
              const see = (text) => text.trim().split(/[^A-Za-z]+/).filter((word) => word.length > 1).length > 4 && !/[\u0980-\u09ff]/.test(text) && found.push(text.trim());
              for (const root of document.querySelectorAll('.mac-win.is-open, .mac-dock, .mac-theme-menu, [data-theme-button], .press-search .hits')) {
                for (const each of [root, ...root.querySelectorAll('*')]) {
                  if (each.closest('#bshScreen, pre, .os-kbd')) continue;
                  for (const name of ['aria-label', 'title', 'placeholder']) see(each.getAttribute(name) ?? '');
                  for (const node of each.childNodes) if (node.nodeType === 3) see(node.data);
                }
              }
              return found;
            });
          const NAMES = ['Show Git Branch in Prompt', 'Open · Add · Theme · Icons · Doctor · Clear · Restart · Quit'];
          const inBangla = async (where) => assert.deepEqual((await english()).filter((text) => !NAMES.includes(text) && !/^bsh — |^\S+ \(.+\)$/.test(text)), [], where);
          const openApp = (id) => page.evaluate((id) => window.__macos.openWindow(id, { instant: true }), id);
          await openApp('settings');
          await page.locator('.mac-title', { hasText: 'System Settings' }).waitFor();
          for (const tab of ['appearance', 'desktop', 'rain', 'shell', 'accessibility', 'keyboard', 'about']) {
            await page.evaluate((tab) => document.querySelector(`[data-os-tab=${tab}]`).click(), tab);
            await page.waitForTimeout(50);
            await inBangla(tab);
          }
          assert.match(await page.locator('.os-main a', { hasText: 'শুরু' }).getAttribute('href'), /\/bn\/start\/$/);
          await page.locator('#osSearch').fill('dock');
          await page.locator('.os-search-hit').first().waitFor();
          await openApp('icons');
          await page.locator('.if-tile').first().waitFor();
          await openApp('packages');
          await openApp('playground');
          const playground = page.frameLocator('#pgFrame');
          await playground.getByRole('button', { name: 'Link copy করুন' }).waitFor();
          await playground.getByRole('radio', { name: 'Result' }).click();
          await playground.frameLocator('iframe').getByRole('button', { name: 'এক কাপ ঢালুন' }).waitFor();
          await openApp('cli');
          await page.waitForTimeout(50);
          await inBangla('windows');
          await page.evaluate(() => window.__macos.openSearch());
          await page.locator('.press-search input').fill('auth');
          await page.locator('.spot-hit').first().waitFor();
          await page.locator('.press-search input').fill('doctor');
          await page.locator('.spot-hit').first().waitFor();
          await inBangla('search');
          await page.keyboard.press('Escape');
          await page.evaluate(() => document.querySelector('header a[hreflang=en]').click());
          await page.waitForFunction(() => document.documentElement.lang === 'en');
          await page.locator('[data-win=settings] .mac-title', { hasText: 'System Settings' }).waitFor({ state: 'attached' });
          await playground.getByRole('button', { name: 'Copy link' }).waitFor();
          assert.equal(await page.evaluate(() => /[\u0980-\u09ff]/.test(document.querySelector('#macDesktop').textContent)), false);
          assert.deepEqual(page.errors, []);
        });

        test('another language comes without a reload, and the rain, the cat and the dock go on', async () => {
          for (const [path, there] of [['/start/', '/bn/start/'], ['/', '/bn/']]) {
            const page = await open(path);
            if (path === '/') {
              await scene(page);
              await page.locator('[data-dock-app=settings]').click();
              await page.locator('.mac-win.is-open').waitFor();
            }
            await page.evaluate(() => (window.stays = document.querySelector('.rain')?.scene ?? true));
            const change = async (language, to) => {
              await page.locator('header .tools details.menu > summary').click();
              await page.locator(`header a[hreflang=${language}]`).click();
              await page.waitForFunction((lang) => document.documentElement.lang === lang, language);
              assert.equal(new URL(page.url()).pathname, to);
              assert.ok(await page.evaluate(() => window.stays === (document.querySelector('.rain')?.scene ?? true)), `${path} was loaded again`);
              assert.deepEqual(page.errors, []);
            };
            await change('bn', there);
            assert.equal(await page.locator('.top-nav a').first().textContent(), 'শুরু');
            assert.equal(await page.locator('.foot h2').first().textContent(), 'শিখুন');
            if (path === '/') {
              assert.equal(await page.locator('[data-rain-toggle]').getAttribute('title'), 'বৃষ্টি থামান');
              assert.equal(await cat(page), 2);
              assert.ok(await page.locator('.mac-win.is-open').isVisible());
              assert.equal(await page.locator('[data-action-slot=start] a').getAttribute('href'), '/bn/start/');
              assert.ok(await page.evaluate(() => !document.querySelector('.rain').scene.state.paused));
            }
            // The search reads the pages of the new language.
            await page.locator(path === '/' ? '[data-dock-action=search]' : '[data-search-button]').first().click();
            await page.locator('.press-search input').fill(path === '/' ? 'playground' : 'ছোট app');
            await page.locator(path === '/' ? '.press-search .spot-hit' : '.press-search .hit[href="/bn/start/"]').first().waitFor();
            await page.keyboard.press('Escape');
            await change('en', path);
            await page.goBack();
            await page.waitForFunction(() => document.documentElement.lang === 'bn');
            assert.deepEqual(page.errors, []);
          }
        });

        test('the examples of the guides do what the text beside them says', async () => {
          let page = await open('/guides/forms/');
          let shown = page.locator('[data-live]').first();
          const button = (name) => shown.getByRole('button', { name, exact: true });
          const says = (text) => shown.getByText(text, { exact: false }).first().waitFor();
          await button('Save').click();
          await says('Write the name of the customer.');
          assert.equal(await page.evaluate(() => document.activeElement.getAttribute('name')), 'name');
          await shown.getByLabel('Customer').fill('Nadia');
          await button('Save').click();
          await says('try again');
          assert.equal(await shown.getByLabel('Customer').inputValue(), 'Nadia');
          await button('Save').click();
          await says('Saved the order of Nadia.');
          assert.equal(await shown.getByLabel('Customer').inputValue(), '');
          assert.deepEqual(page.errors, []);

          page = await open('/guides/sign-in/');
          shown = page.locator('[data-live]').first();
          await shown.getByRole('link', { name: 'My orders' }).click();
          await shown.getByLabel('Name').fill('Mei');
          await button('Sign in').click();
          await says('These are the orders of Mei.');
          await button('Sign out').click();
          await says('Everybody can see the teas.');
          assert.deepEqual(page.errors, []);

          page = await open('/guides/data/');
          shown = page.locator('[data-live]').first();
          await says('Darjeeling');
          await shown.getByLabel('The server works').uncheck();
          await button('Load again').click();
          await says('The teas did not come.');
          await shown.getByLabel('The server works').check();
          await button('Try again').click();
          await says('Darjeeling');

          page = await open('/guides/theme/');
          shown = page.locator('[data-live]').first();
          const ground = () => shown.locator('.card').evaluate((card) => getComputedStyle(card).backgroundColor);
          await says('Sylhet green');
          const light = await ground();
          await shown.getByRole('switch', { name: 'Dark' }).click();
          assert.notEqual(await ground(), light);

          page = await open('/from-react/');
          shown = page.locator('[data-live]').first();
          await button('1 cups').click();
          await button('2 cups').click();
          await says('This component ran 1 time.');
          assert.deepEqual(page.errors, []);
        });

        test('the home page fits a phone, upright and on its side, also when it turns', async () => {
          const page = await open('/', { viewport: { width: 390, height: 844 } });
          await scene(page);
          for (const viewport of [{ width: 844, height: 390 }, { width: 390, height: 844 }]) {
            await page.setViewportSize(viewport);
            await page.waitForFunction((width) => document.querySelector('.rain').scene.view().wide === width, viewport.width);
            const outside = await page.evaluate(() =>
              [...document.querySelectorAll('.mac-dock, .clouds a, .press-bar summary')].filter((each) => {
                const { left, right, top, bottom } = each.getBoundingClientRect();
                return left < 0 || right > innerWidth || top < 0 || bottom > innerHeight;
              }).length);
            assert.equal(outside, 0, `${viewport.width} wide`);
          }
          for (const path of ['/', '/bn/'])
            for (const width of [320, 360, 390, 768, 844, 1000]) {
              await page.goto(new URL(path, page.url()).href);
              await page.setViewportSize({ width, height: 700 });
              await page.locator('.mac-theme-menu').first().waitFor({ state: 'attached' });
              const over = await page.evaluate(() => {
                const bar = [...document.querySelectorAll('a.brand, .family > summary, .tools > *, .press-bar summary')].map((each) => each.getBoundingClientRect()).filter(({ width }) => width);
                return bar.flatMap((a, i) => bar.slice(i + 1).filter((b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom).map((b) => [a.left, a.right, b.left, b.right].map(Math.round)));
              });
              assert.deepEqual(over, [], `${path} ${width} wide: buttons lie on each other`);
            }
          assert.deepEqual(page.errors, []);
        });
      }

      if (name === 'js')
        test('the examples of the first guides do what the text beside them says', async () => {
          let page = await open('/docs/signals/');
          const live = (at) => page.locator('[data-live]').nth(at);
          const press = (at, label) => live(at).getByRole('button', { name: label, exact: true }).click();
          const says = (at, text) => live(at).getByText(text).first().waitFor();
          await live(0).scrollIntoViewIfNeeded();
          await press(0, 'Pour');
          await says(0, 'Cups: 2');
          await live(1).scrollIntoViewIfNeeded();
          await live(1).getByLabel('Price of one').fill('5');
          await says(1, 'Together: 10');
          assert.deepEqual(page.errors, []);

          page = await open('/docs/components/');
          await live(0).scrollIntoViewIfNeeded();
          await press(0, 'Assam: 0');
          await says(0, 'Assam: 1');
          await says(0, 'Sencha: 0');
          await live(1).scrollIntoViewIfNeeded();
          await press(1, 'Another tea');
          await says(1, 'Follows: Sencha');
          await says(1, 'Stays: Assam');
          await live(2).scrollIntoViewIfNeeded();
          await press(2, 'More');
          await says(2, 'Cups: 3');
          await live(3).scrollIntoViewIfNeeded();
          await says(3, 'Fresh Darjeeling');
          await live(4).scrollIntoViewIfNeeded();
          await says(4, 'Steeping for 1 s');
          await press(4, 'Pour');
          await says(4, 'Ready.');
          await press(4, 'Steep again');
          await says(4, 'Steeping for 0 s');
          assert.deepEqual(page.errors, []);

          page = await open('/docs/lists/');
          await live(0).scrollIntoViewIfNeeded();
          await says(0, 'Closed. Come back at nine.');
          await press(0, 'Open the shop');
          await says(0, 'Come in, the water is hot.');
          await live(1).scrollIntoViewIfNeeded();
          for (const _ of [1, 2]) await press(1, 'One more minute');
          await says(1, '2 min: just right.');
          for (const _ of [1, 2, 3]) await press(1, 'One more minute');
          await says(1, '5 min: bitter.');
          await live(2).scrollIntoViewIfNeeded();
          const row = await live(2).getByRole('listitem').first().elementHandle();
          await press(2, 'Add one on top');
          await says(2, '1. Tea 3');
          assert.match(await row.textContent(), /^2\. Assam/); // the same element, one place lower
          for (const _ of [1, 2, 3]) await live(2).getByRole('button', { name: 'Sell' }).first().click();
          await says(2, 'All sold.');
          await live(3).scrollIntoViewIfNeeded();
          await live(3).getByLabel('Guest 1').click();
          await page.keyboard.press('End');
          await page.keyboard.type(' Lovelace');
          await says(3, 'Tea for Ada Lovelace and Grace');
          assert.deepEqual(page.errors, []);
        });

      test('without a script the page can be read, and the footer shows the name', async () => {
        const page = await open('/', { javaScriptEnabled: false });
        assert.ok(await page.locator('header').isVisible());
        assert.ok(await page.locator('h1').isVisible());
        assert.ok(await page.locator('footer.foot').isVisible());
        assert.ok(await page.locator('.rain .dry svg').isVisible());
        if (name === 'docs') assert.ok(await page.locator('.mac-dock-wrap').isHidden());
      });

      // The home page of the docs is a showpiece: a dock with windows, a cat and mice. Every other page stays small.
      for (const [path, limit] of name === 'docs' ? [['/', 95], ['/start/', 15]] : [['/', 15]])
        test(`${path} loads at most ${limit} kB of script, live examples aside`, async () => {
          const page = await open(path);
          await page.waitForTimeout(800);
          const soft = page.scripts.filter(({ url }) => url.endsWith('/assets/soft.js'));
          const base = page.scripts.filter(({ url }) => !url.endsWith('/assets/soft.js'));
          const size = base.reduce((sum, { body }) => sum + gzipSync(body).length, 0);
          assert.ok(size > 0 && size <= limit * 1000, `base ${size} bytes`);
          for (const { body } of soft) {
            const softSize = gzipSync(body).length;
            assert.ok(softSize > 0 && softSize <= 8_500, `soft.js ${softSize} bytes`);
          }
        });
    });
