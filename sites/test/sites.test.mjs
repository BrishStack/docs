// Tries every built site: `npm run sites -- build`, then `npm run test:sites`. BROWSER=webkit tries one browser only, SITES=js,css only these sites.
import assert from 'node:assert/strict';
import { existsSync, globSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { after, afterEach, before, describe, test } from 'node:test';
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
async function chooseDevice(page, example, name) {
  await example.getByRole('combobox', { name: 'Device' }).click();
  await page.getByRole('option', { name }).click();
}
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
          // The links to the example apps name the port of `npm run sites -- preview docs`. Here this server answers.
          response.end(name === 'docs' && candidate.endsWith('.html') ? body.toString().replaceAll('http://localhost:4431/examples/', '/examples/') : body);
          return;
        } catch {}
      }
      response.writeHead(404, { 'content-type': TYPES['.html'] }).end(readFileSync(join(root, '404.html')));
    });
    await new Promise((done) => server.listen(0, '127.0.0.1', done));
    servers.set(name, server);
  }
});
after(() => servers.forEach((server) => server.close()));

/** Tags such as <br> that people would read, outside code. */
const literalTags = () => {
  const found = [];
  const walker = document.createTreeWalker(document.querySelector('main') ?? document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode())
    if (/<\/?[a-z][a-z0-9]*\s*\/?>/.test(walker.currentNode.data) && !walker.currentNode.parentElement.closest('pre, code, script, style, noscript, textarea, [data-live]'))
      found.push(walker.currentNode.data);
  return found;
};

for (const engine of process.env.BROWSER?.split(',') ?? ['chromium', 'firefox', 'webkit'])
  for (const name of process.env.SITES?.split(',') ?? ready)
    describe(`${name} in ${engine}`, () => {
      const pages = globSync('**/*.html', { cwd: join(here, name, 'dist'), exclude: ['assets/**', 'builder/**', 'sample/**', 'examples/*/**'] })
        .filter((file) => file.endsWith('index.html'))
        .map((file) => `/${file.slice(0, -'index.html'.length)}`)
        // The pages of the icons are all made in one way: these stand for the others.
        .filter((path) => !path.startsWith('/icon/') || ['/icon/arrow-left/', '/icon/trash/', '/icon/chevrons-up-down/', '/icon/brand-mastercard/'].includes(path));
      let browser;
      before(async () => {
        browser = await playwright[engine].launch();
      });
      after(() => browser.close());
      // Pages that stay open keep moving, and slow down all tests after them.
      afterEach(() => Promise.all(browser.contexts().map((context) => context.close())));

      async function open(path, options = {}) {
        const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, ...options });
        const page = await context.newPage();
        // The machines of GitHub are slower, and draw without a graphics card.
        page.setDefaultTimeout(process.env.CI ? 30_000 : 8000);
        page.errors = [];
        // Chromium at times leaves out the fade between two pages, and says so. The page itself is right.
        // A slow browser may finish a change of size in the next frame, and says so. Again and again is a real loop.
        let late = 0;
        page.on('pageerror', ({ message }) => {
          if (/^Transition was aborted.*ViewTransition opt-in disabled$/.test(message)) return;
          if (/^ResizeObserver loop completed/.test(message) && ++late <= 3) return;
          page.errors.push(message);
        });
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

      if (name === 'router')
        test('a link of a live example, opened in a new tab, tells where it belongs and leads back', async () => {
          const start = '/docs/components/';
          const page = await open(start);
          const link = page.locator('[data-live] a[href]').last();
          await link.scrollIntoViewIfNeeded();
          const inTab = page.context().waitForEvent('page');
          if (engine !== 'webkit') await link.click({ button: 'middle' });
          // Playwright's WebKit opens no tab for the middle button.
          else await (await page.context().newPage()).goto(await link.evaluate((a) => a.href), { referer: page.url() });
          const tab = await inTab;
          await tab.getByRole('heading', { level: 1, name: 'Page not found' }).waitFor();
          await tab.getByText('only inside that example').waitFor();
          await tab.getByRole('link', { name: 'Back to the example' }).click();
          await tab.waitForURL((url) => url.pathname === start);
          // Someone who types a wrong address reads nothing about examples.
          await page.goto(new URL('/teas/assam', page.url()).href);
          await page.getByRole('heading', { level: 1, name: 'Page not found' }).waitFor();
          assert.equal(await page.getByText('only inside that example').count(), 0);
        });

      test('the search of the header opens in the middle, finds, and gives the focus back, at every width', async () => {
        const guide = pages.find((path) => /^\/(docs\/)?[a-z-]+\/$/.test(path) && !/playground|tutorial/.test(path));
        const word = { docs: 'signal', js: 'signal', css: 'colour', primitives: 'dialog', icons: 'icon', ui: 'button', router: 'route', press: 'search', editor: 'block' }[name];
        for (const path of ['/', guide])
          for (const width of [1280, 820, 390, 320]) {
            const where = `${path} at ${width}`;
            const page = await open(path, { viewport: { width, height: 800 }, reducedMotion: 'reduce' });
            if (name === 'docs' && path === '/') await page.waitForFunction(() => window.__macos);
            const button = page.locator('header [data-search-button]');
            const input = page.locator('.press-search .field input');
            // Nothing in the bar stands over something else.
            const over = await page.evaluate(() => {
              const all = [...document.querySelectorAll('.brand, .family > summary, .tools > *, .press-bar > .side summary')].map((each) => each.getBoundingClientRect()).filter((box) => box.width);
              return all.some((a, at) => all.slice(at + 1).some((b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1));
            });
            assert.equal(over, false, `${where}: the header has no room`);
            await button.click();
            await input.fill(word);
            const chosen = page.locator('.press-search [role=option][aria-selected=true]');
            await page.locator('.press-search [role=option] mark').first().waitFor();
            const box = await page.locator('.press-search .panel').boundingBox();
            const seen = await page.evaluate(() => document.querySelector('.press-search').clientWidth);
            assert.ok(Math.abs(box.x - (seen - box.x - box.width)) <= 1, `${where}: ${box.x} on the left, ${seen - box.x - box.width} on the right`);
            assert.ok(box.x >= 0 && box.y >= 0 && box.y + box.height <= 800, `${where}: the box is cut`);
            const first = await chosen.getAttribute('id');
            assert.equal(await input.getAttribute('aria-activedescendant'), first);
            await page.keyboard.press('ArrowDown');
            assert.notEqual(await chosen.getAttribute('id'), first, where);
            assert.equal(await input.getAttribute('aria-activedescendant'), await chosen.getAttribute('id'));
            await page.keyboard.press('Escape');
            await page.waitForFunction(() => !document.querySelector('.press-search').open);
            assert.ok(await button.evaluate((each) => each === document.activeElement), `${where}: the focus is lost`);
            for (const key of ['/', 'Control+k']) {
              await page.keyboard.press(key);
              await page.waitForFunction(() => document.querySelector('.press-search').open);
              await page.keyboard.press('Escape');
              await page.waitForFunction(() => !document.querySelector('.press-search').open);
            }
            await button.click();
            await input.fill(word);
            await page.locator('.press-search [role=option] mark').first().waitFor();
            const to = await chosen.evaluate((each) => each.dataset.href || each.href);
            // The home page of docs finds packages first, which are on other sites.
            if (new URL(to).port === new URL(page.url()).port) {
              await page.keyboard.press('Enter');
              await page.waitForURL(to);
            }
            assert.deepEqual(page.errors, []);
            await page.context().close();
          }
      });

      for (const colorScheme of ['light', 'dark'])
        test(`every page works, can be read and fits, ${colorScheme}`, async () => {
          assert.ok(pages.length > 1);
          for (const path of pages) {
            // Without movement, so that every page is looked at in its last state.
            const page = await open(path, { colorScheme, reducedMotion: 'reduce', viewport: { width: 320, height: 700 } });
            // These two stand alone.
            const hasFooter = !(name === 'docs' && path.endsWith('/playground/')) && !/^\/tutorial\/\d/.test(path);
            const isFront = /^\/(bn\/)?$/.test(path);
            await toEnd(page, isFront);
            assert.ok(await page.locator('header').first().isVisible(), `${path} missing header`);
            const tags = await page.evaluate(literalTags);
            assert.deepEqual(tags, [], `${path} shows HTML as text`);
            if (hasFooter) {
              assert.ok(await page.locator('footer.foot').isVisible(), `${path} missing footer`);
              assert.equal(await page.locator('.rain').isVisible(), isFront, `${path}: the rain is for front pages only`);
            }
            const wide = await page.evaluate(() => document.documentElement.scrollWidth);
            assert.ok(wide <= 320, `${path} is ${wide} wide in a window of 320`);
            await page.setViewportSize({ width: 1280, height: 800 });
            // Groups of classes out of sight have no layout, and axe then sees one over the other.
            await page.addStyleTag({ content: '.group-of-classes { content-visibility: visible !important; }' });
            await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))));
            // Known WAI-ARIA / live-demo overlaps on three package-owned guide pages:
            // - tree-view: a treeitem's aria-label names the branch, not its nested children (see primitives/test/browser/widgets4.test.tsx).
            // - pagination: the live <Pagination> demo defaults to aria-label="Pages", matching Press's sidebar nav.
            // - breadcrumb: its live demos are all called "Breadcrumb", and an app has only one on a page.
            const axeRules =
              path === '/docs/tree-view/'
                ? { 'label-content-name-mismatch': { enabled: false } }
                : ['/docs/pagination/', '/docs/breadcrumb/'].includes(path)
                  ? { 'landmark-unique': { enabled: false } }
                  : undefined;
            const axeOptions = axeRules ? { rules: axeRules } : {};
            // The small pictures of the classes show each colour as it is, black on dark too.
            const wrong = await page.evaluate(
              `${axe}; axe.run({ exclude: ['iframe', '.finder .tile .stage'] }, ${JSON.stringify(axeOptions)}).then(({ violations }) => violations.map(({ id, nodes }) => id + ' ' + nodes[0].html))`,
            );
            assert.deepEqual(wrong, [], path);
            assert.deepEqual(page.errors, [], path);
            await page.context().close();
          }
        });

      test('the list of pages is one line for each, marks the page in the colour of the site, and keeps its place', async () => {
        const guides = pages.filter((path) => /^\/docs\/[a-z-]+\/$|^\/(start|project)\/$/.test(path));
        const page = await open(guides.at(-1));
        const rows = page.locator('.side a.row');
        await page.waitForFunction(() => document.documentElement.dataset.js);
        const seen = () =>
          page.evaluate(() => {
            const row = document.querySelector('.side .row[aria-current="page"]');
            const box = row.getBoundingClientRect();
            const probe = document.body.appendChild(Object.assign(document.createElement('i'), { style: 'background: var(--brand-soft)' }));
            const soft = getComputedStyle(probe).backgroundColor;
            probe.remove();
            return { marked: getComputedStyle(row).backgroundColor === soft, inSight: box.top > 0 && box.bottom <= innerHeight };
          });
        assert.deepEqual(await seen(), { marked: true, inSight: true });
        assert.deepEqual(await rows.evaluateAll((all) => all.filter((row) => row.offsetHeight > 36).map((row) => row.textContent)), []);
        const isLong = (await rows.count()) > 40;
        assert.equal(await page.locator('.side .find').count(), isLong ? 1 : 0);
        const counts = await page.locator('.side .group').evaluateAll((all) => all.map((each) => [each.querySelector('.count')?.textContent, String(each.querySelectorAll('li').length)]));
        if (isLong) for (const [told, real] of counts) assert.equal(told, real);
        await page.evaluate(() => (window.kept = true));
        await rows.nth(-2).click();
        await page.waitForTimeout(300);
        assert.deepEqual(await seen(), { marked: true, inSight: true });
        assert.equal(await page.evaluate(() => window.kept), true);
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

      if (name !== 'docs')
        test('the footer is the stage of the docs home: a whole window, free floor beside the word, and a card for each logo', async () => {
          for (const [width, height, lines] of [[1280, 800, 1], [390, 844, 2]]) {
            const page = await open('/', { viewport: { width, height } });
            await toEnd(page);
            await page.waitForFunction(() => document.querySelector('.rain').row);
            const seen = await page.evaluate(() => {
              const box = document.querySelector('.rain');
              const { letters, floor } = box.row;
              const high = box.getBoundingClientRect().height;
              const clouds = [...box.querySelectorAll('.clouds a')].map((a) => a.getBoundingClientRect());
              const over = clouds.some((a, at) => clouds.slice(at + 1).some((b) => a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1));
              return { high, bar: document.querySelector('.top').getBoundingClientRect().height, lines: new Set(letters.map(({ base }) => base)).size, left: Math.min(...letters.map(({ x }) => x)), floor, over, inside: clouds.every(({ left, right }) => left >= 0 && right <= innerWidth) };
            });
            assert.ok(Math.abs(seen.high + seen.bar - height) < 60, `${width}: the stage is ${seen.high} high`);
            assert.equal(seen.lines, lines, `${width}: lines`);
            assert.ok(seen.left >= 42, `${width}: the word begins at ${seen.left}`);
            assert.ok(seen.floor < seen.high, `${width}: the floor is out of sight`);
            assert.deepEqual([seen.over, seen.inside], [false, true], `${width}: the logos have no room`);
            assert.equal(await page.getByText('Hold to pour').count(), 0);
            if (lines === 1)
              for (const at of ['icons', 'cli']) {
                await page.locator(`[data-cloud=${at}]`).hover();
                const card = page.locator(`[data-cloud=${at}] .cloud-card`);
                await page.waitForFunction((at) => getComputedStyle(document.querySelector(`[data-cloud=${at}] .cloud-card`)).opacity === '1', at);
                const box = await card.boundingBox();
                assert.ok(box.x >= 0 && box.x + box.width <= width, `${at}: the card is cut`);
              }
            assert.deepEqual(page.errors, []);
          }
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
            // A slow machine draws fewer dots on the same stage.
            return { strong: strong / (canvas.width / canvas.clientWidth) ** 2, sum };
          });
        await toEnd(page);
        await page.waitForTimeout(2500);
        let { strong } = await picture();
        for (let i = 0; process.env.CI && strong <= 500 && i < 30; i++) {
          await page.waitForTimeout(1000);
          ({ strong } = await picture());
        }
        assert.ok(strong > 500, `only ${strong} strong dots`);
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

      if (name === 'ui')
        test('the blocks work from start to end, and each field has one name', async () => {
          const page = await open('/docs/blocks/');
          const block = (at) => page.locator('[data-live]').nth(at);
          const inside = (at) => block(at).frameLocator('iframe');
          const near = (at) => block(at).scrollIntoViewIfNeeded();

          await near(0);
          const signIn = block(0).getByRole('button', { name: 'Sign in' });
          const email = block(0).getByRole('textbox', { name: 'Email', exact: true });
          const password = block(0).getByRole('textbox', { name: 'Password', exact: true });
          await signIn.click();
          await block(0).getByText('Write the whole address, with an @.').waitFor();
          assert.equal(await page.evaluate(() => document.activeElement.name), 'email');
          await email.fill('nadia@example.com');
          await password.fill('assam');
          await signIn.click();
          await block(0).getByText('Email and password do not fit').waitFor();
          await password.fill('darjeeling');
          await signIn.click();
          await block(0).getByText('You are in.').waitFor();
          assert.equal(await block(0).getByRole('alert').count(), 0);

          await near(1);
          const rows = inside(1).locator('tbody tr');
          const total = inside(1).getByRole('columnheader', { name: /Total/ });
          await total.getByRole('button').click();
          assert.equal(await total.getAttribute('aria-sort'), 'descending');
          assert.match(await rows.first().innerText(), /Amara Okafor/);
          await inside(1).getByRole('button', { name: /3/ }).click();
          assert.equal(await rows.count(), 1);
          const search = inside(1).getByRole('searchbox', { name: 'Search orders' });
          await search.fill('ow');
          assert.equal(await rows.count(), 2);
          await search.fill('zzz');
          await inside(1).getByRole('button', { name: 'Show all orders' }).click();
          await inside(1).getByText('11 orders').waitFor();
          assert.equal(await search.inputValue(), '');
          assert.ok(await search.evaluate((field) => field === document.activeElement));
          await inside(1).getByRole('combobox', { name: 'State' }).click();
          await inside(1).getByRole('option', { name: 'Late' }).click();
          await inside(1).getByText('2 orders').waitFor();

          await near(2);
          await inside(2).getByRole('textbox', { name: 'Name', exact: true }).waitFor();
          await inside(2).getByRole('button', { name: 'Save' }).click();
          await inside(2).getByText('Your profile is saved').first().waitFor();
          await inside(2).getByRole('switch', { name: 'Send a text when a parcel leaves' }).click();
          await inside(2).getByRole('button', { name: 'Delete the account' }).click();
          await inside(2).getByRole('alertdialog', { name: 'Delete your account?' }).waitFor();
          assert.deepEqual(page.errors, []);
        });

      if (name === 'ui')
        test('the page layouts fill the window, and work on a phone', async () => {
          const page = await open('/docs/layouts/');
          const layout = (at) => page.locator('[data-live]').nth(at);
          const inside = (at) => layout(at).frameLocator('iframe');
          const hasFocus = (locator) => locator.evaluate((element) => element === document.activeElement);

          for (let at = 0; at < 5; at++) {
            await layout(at).scrollIntoViewIfNeeded();
            const root = inside(at).locator('.run > *').first();
            for (const device of ['Laptop, 1024 px', 'Phone, 390 px']) {
              await chooseDevice(page, layout(at), device);
              await root.waitFor();
              const size = await root.evaluate((element) => {
                const { left, top, width, height } = element.getBoundingClientRect();
                const { clientWidth, scrollWidth } = document.documentElement;
                return { left, top, rest: clientWidth - width, isHigh: height >= innerHeight - 1, wide: scrollWidth - clientWidth };
              });
              assert.deepEqual(size, { left: 0, top: 0, rest: 0, isHigh: true, wide: 0 }, `${at}, ${device}`);
            }
          }

          // All are on a phone now.
          await inside(0).getByRole('button', { name: 'Menu' }).click();
          await inside(0).getByRole('dialog').getByRole('link', { name: 'Prices' }).click();
          await inside(0).getByRole('dialog').waitFor({ state: 'hidden' });

          await inside(1).getByRole('button', { name: 'Pages' }).click();
          await inside(1).getByRole('dialog').getByRole('link', { name: 'People' }).click();
          await inside(1).getByRole('heading', { name: 'People' }).waitFor();
          assert.ok(await inside(1).getByRole('main').evaluate((main) => main.scrollHeight > main.clientHeight));

          await inside(2).getByRole('button', { name: 'Ben Okafor' }).click();
          const title = inside(2).getByRole('heading', { name: 'Lunch on Friday?' });
          await title.waitFor();
          assert.ok(await hasFocus(title));
          await inside(2).getByRole('button', { name: 'Back to the list' }).click();
          assert.ok(await hasFocus(inside(2).getByRole('button', { name: 'Ben Okafor' })));
          assert.deepEqual(page.errors, []);
        });

      if (name === 'ui')
        test('the form goes from its first problem to a booking', async () => {
          const page = await open('/docs/build-a-form/');
          const form = page.locator('[data-live]').nth(2);
          await form.scrollIntoViewIfNeeded();
          const send = form.getByRole('button', { name: 'Book the room' });
          const focused = () => page.evaluate(() => document.activeElement.closest('[role=group]:not(.run)')?.getAttribute('aria-labelledby') || document.activeElement.name || document.activeElement.role || document.activeElement.getAttribute('role'));
          const focusIn = (locator) => locator.evaluate((element) => element.contains(document.activeElement));

          await send.click();
          await form.getByText('Write your name.').waitFor();
          assert.equal(await focused(), 'name');
          await form.getByRole('textbox', { name: 'Name' }).fill('Ana');
          assert.equal(await form.getByText('Write your name.').count(), 0);
          await form.getByRole('textbox', { name: 'Email' }).fill('ana@example.com');

          await send.click();
          const stay = form.getByRole('group', { name: 'Your stay' });
          assert.ok(await focusIn(stay), 'the days have the focus');
          await stay.getByRole('button').click();
          await page.getByRole('button', { name: 'Next month' }).click();
          const days = page.getByRole('gridcell').locator('visible=true');
          await days.getByText('12', { exact: true }).first().click();
          await days.getByText('14', { exact: true }).first().click();

          await send.click();
          const room = form.getByRole('combobox', { name: 'Room' });
          assert.ok(await focusIn(room), 'the list has the focus');
          await room.click();
          await page.getByRole('option', { name: 'To the lake' }).click();
          await form.getByRole('radio', { name: 'By car' }).click();

          await send.click();
          assert.equal(await focused(), 'plate');
          await form.getByRole('textbox', { name: 'Number plate' }).fill('AB 12');
          await send.click();
          const rules = form.getByRole('checkbox');
          assert.ok(await focusIn(rules), 'the box has the focus');
          await rules.click();

          await send.click();
          await form.getByText('We could not reach the house').waitFor();
          assert.equal(await form.getByRole('textbox', { name: 'Name' }).inputValue(), 'Ana');
          await send.click();
          const end = form.getByRole('heading', { name: 'See you soon, Ana' });
          await end.waitFor();
          assert.ok(await focusIn(end));
          assert.deepEqual(page.errors, []);
        });

      if (name === 'ui')
        test('the other blocks work too, and the focus is never lost', async () => {
          const page = await open('/docs/blocks/');
          const block = (at) => page.locator('[data-live]').nth(at);
          const inside = (at) => block(at).frameLocator('iframe');
          const near = (at) => block(at).scrollIntoViewIfNeeded();
          const hasFocus = (locator) => locator.evaluate((element) => element.contains(document.activeElement) && document.activeElement !== document.body);

          // Make an account
          await near(3);
          const account = block(3);
          await account.getByRole('textbox', { name: 'Email', exact: true }).fill('nadia@example.com');
          await account.getByRole('textbox', { name: 'Password', exact: true }).fill('short');
          await account.getByRole('button', { name: 'Go on' }).click();
          await account.getByText('Use at least 8 letters for the password.').waitFor();
          await account.getByRole('textbox', { name: 'Password', exact: true }).fill('long enough');
          await account.getByRole('button', { name: 'Go on' }).click();
          await account.getByText('We sent six digits to nadia@example.com.').waitFor();
          await account.getByRole('textbox').first().click();
          await page.keyboard.type('111111');
          await account.getByText('This is not the code.').waitFor();
          await account.getByRole('button', { name: 'Another address' }).click();
          assert.equal(await account.getByText('This is not the code.').count(), 0);
          await account.getByRole('textbox', { name: 'Password', exact: true }).fill('long enough');
          await account.getByRole('button', { name: 'Go on' }).click();
          await account.getByText('We sent six digits').waitFor();
          await account.getByRole('textbox').first().click();
          await page.keyboard.type('123456');
          await account.getByText('Your account is ready.').waitFor();
          assert.ok(await hasFocus(account.getByRole('heading', { name: 'Welcome' })));

          // The first page of an office
          await near(4);
          await chooseDevice(page, block(4), 'Phone, 390 px');
          await inside(4).getByRole('button', { name: 'Pages' }).click();
          await inside(4).getByRole('dialog').getByRole('link', { name: 'Customers' }).waitFor();
          await page.keyboard.press('Escape');
          await inside(4).getByRole('dialog').waitFor({ state: 'hidden' });
          assert.ok(await hasFocus(inside(4).getByRole('button', { name: 'Pages' })));

          // An order
          await near(5);
          await inside(5).getByRole('button', { name: 'Call off' }).click();
          await inside(5).getByRole('button', { name: 'Call it off' }).click();
          await inside(5).getByText('We will not send this order.').waitFor();
          await inside(5).getByRole('alertdialog').waitFor({ state: 'hidden' });
          assert.ok(await hasFocus(inside(5).getByRole('heading', { name: 'Order 1049' })));

          // A basket
          await near(6);
          const basket = block(6);
          await basket.getByText('€47').waitFor();
          await basket.getByRole('spinbutton', { name: 'Bags of Assam' }).fill('3');
          await page.keyboard.press('Tab');
          await basket.getByText('€63').waitFor();
          await basket.getByRole('button', { name: 'Take out Assam' }).click();
          await basket.getByText('€39').waitFor();
          assert.ok(await hasFocus(basket.getByRole('button', { name: 'Bring back Assam' })));
          await basket.getByRole('button', { name: 'Bring back Assam' }).click();
          await basket.getByText('€63').waitFor();
          assert.ok(await hasFocus(basket.getByRole('heading', { name: 'Your basket' })));
          for (const tea of ['Darjeeling', 'Assam', 'Jasmine']) await basket.getByRole('button', { name: `Take out ${tea}` }).click();
          await basket.getByText('Nothing in it yet').waitFor();

          // Check out
          await near(7);
          const order = block(7);
          await order.getByRole('textbox', { name: 'Name', exact: true }).fill('Nadia Rahman');
          await order.getByRole('textbox', { name: 'Street and number' }).fill('Lake Road 12');
          await order.getByRole('button', { name: 'Go on' }).click();
          assert.ok(await hasFocus(order.getByRole('heading', { name: 'Payment' })));
          await order.getByRole('radio', { name: 'At the door' }).click();
          await order.getByRole('button', { name: 'Back' }).click();
          assert.equal(await order.getByRole('textbox', { name: 'Name', exact: true }).inputValue(), 'Nadia Rahman');
          await order.getByRole('button', { name: 'Go on' }).click();
          assert.ok(await order.getByRole('radio', { name: 'At the door' }).isChecked());
          await order.getByRole('button', { name: 'Go on' }).click();
          await order.getByText('€42').waitFor();
          await order.getByRole('button', { name: 'Order and pay' }).click();
          await order.getByText('Your tea leaves tomorrow.').waitFor();

          // People and their rights
          await near(8);
          const ask = inside(8).getByRole('textbox', { name: 'Email', exact: true });
          await ask.fill('mei@example.com');
          await inside(8).getByRole('button', { name: 'Ask in' }).click();
          await inside(8).getByText('This person is here already.').waitFor();
          await ask.fill('amara@example.com');
          await inside(8).getByRole('button', { name: 'Ask in' }).click();
          await inside(8).getByText('We wrote to amara@example.com').first().waitFor();
          assert.equal(await ask.inputValue(), '');
          await inside(8).getByRole('combobox', { name: 'What Mei Tanaka may do' }).click();
          await inside(8).getByRole('option', { name: 'Can change' }).click();
          await inside(8).getByRole('button', { name: 'Take out Jonas Weber' }).click();
          await inside(8).getByRole('alertdialog').getByRole('button', { name: 'Take out' }).click();
          await inside(8).getByRole('alertdialog').waitFor({ state: 'hidden' });
          assert.equal(await inside(8).getByText('jonas@example.com').count(), 0);
          assert.match(await inside(8).getByRole('combobox', { name: 'What Mei Tanaka may do' }).innerText(), /Can change/);
          assert.ok(await hasFocus(ask));

          // Send photos
          await near(9);
          const photo = (name, mimeType) => ({ name, mimeType, buffer: Buffer.from('tea') });
          await block(9).locator('input[type=file]').setInputFiles([photo('leaf.png', 'image/png'), photo('cup.png', 'image/png')]);
          await block(9).getByText('Sent').nth(1).waitFor();
          await block(9).getByRole('button', { name: /leaf\.png/ }).click();
          assert.equal(await block(9).getByText('leaf.png').count(), 0);
          assert.deepEqual(page.errors, []);
        });

      if (name === 'css')
        test('a colour is copied as it will be used, and the examples of the guides move', async () => {
          let page = await open('/docs/colours/');
          await page.evaluate(() => {
            navigator.clipboard.writeText = async (text) => {
              window.copied = text;
            };
          });
          await page.getByRole('button', { name: 'bg-jade-500', exact: true }).click();
          await page.getByText('Copied: bg-jade-500').waitFor();
          await page.getByRole('button', { name: 'In your CSS', exact: true }).click();
          await page.getByRole('button', { name: 'var(--color-ink)', exact: true }).click();
          await page.getByText('Copied: var(--color-ink)').waitFor();
          assert.equal(await page.evaluate(() => window.copied), 'var(--color-ink)');
          assert.deepEqual(page.errors, []);

          page = await open('/docs/widths/');
          const example = page.locator('[data-live]').first();
          await example.scrollIntoViewIfNeeded();
          const card = example.frameLocator('iframe').locator('article');
          const direction = () => card.evaluate((element) => getComputedStyle(element).flexDirection);
          await chooseDevice(page, example, 'Phone, 390 px');
          assert.equal(await direction(), 'column');
          await chooseDevice(page, example, 'Tablet, 768 px');
          assert.equal(await direction(), 'row');
          assert.deepEqual(page.errors, []);

          page = await open('/docs/movement/');
          // An example starts when the reader comes near it.
          await page.locator('[data-live]').nth(1).scrollIntoViewIfNeeded();
          await page.getByRole('button', { name: 'Show the answer' }).click();
          await page.locator('.alert', { hasText: 'Three minutes.' }).waitFor();
          assert.deepEqual(page.errors, []);
        });

      if (name === 'css')
        test('the large picture is that of the class, whichever was open before, and can be used', async () => {
          const page = await open('/docs/classes/');
          await page.locator('.finder .tile').first().waitFor();
          // Each group after the other in one window: the picture of the last one must not stay.
          const wrong = await page.evaluate(async () => {
            const wrong = [];
            const next = () => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done)));
            for (const group of document.querySelectorAll('.group-of-classes')) {
              const title = group.querySelector('h2').textContent;
              const small = group.querySelector('.tile');
              small.click();
              await next();
              const large = document.querySelector('dialog .stage.large');
              const parts = (stage) => [...stage.querySelectorAll('*')].filter((part) => !part.closest('[data-large]')).map((part) => part.tagName).join();
              if (!large || parts(large) !== parts(small.querySelector('.stage'))) wrong.push(title);
              if (large && large.offsetWidth > large.closest('dialog').clientWidth) wrong.push(`${title} is too wide`);
            }
            return wrong;
          });
          assert.deepEqual(wrong, []);
          const show = async (name) => {
            await page.evaluate(() => document.querySelector('dialog').close());
            await page.getByRole('searchbox', { name: 'Find a class' }).fill(name);
            await page.locator('.tile', { has: page.getByText(name, { exact: true }) }).first().click();
          };
          const stage = page.locator('dialog .stage.large');

          await show('flex');
          await show('inset-1/2');
          const [part, all] = await Promise.all([stage.locator('div div').first().boundingBox(), stage.boundingBox()]);
          assert.ok(Math.abs(part.x - all.x - all.width / 2) < 4 && Math.abs(part.y - all.y - all.height / 2) < 4, 'inset-1/2 does not start in the middle');

          // Every box that asks to be scrolled can be, and its class counts there.
          const stuck = [];
          for (const name of ['sticky', 'overflow-auto', 'overscroll-contain', 'bg-local', 'touch-auto', 'scroll-smooth', 'scroll-m-2', 'scroll-p-2', 'snap-center', 'snap-always', 'snap-x', 'snap-mandatory', 'scrollbar-thin']) {
            await show(name);
            const moves = await stage.evaluate((stage) =>
              [...stage.querySelectorAll('[aria-label="A box that scrolls"]')].every((box) => box.scrollHeight > box.clientHeight + 4 || box.scrollWidth > box.clientWidth + 4),
            );
            if (!moves) stuck.push(name);
          }
          assert.deepEqual(stuck, []);
          const fromTop = async (name) => {
            await show(name);
            return stage.locator('[data-on]').evaluate((part) => {
              const box = part.closest('[data-scroll]');
              box.scrollTop = 40;
              return Math.round((part.getBoundingClientRect().top - box.getBoundingClientRect().top) / 2);
            });
          };
          assert.equal(await fromTop('sticky'), 6);
          assert.ok((await fromTop('relative')) < 0);

          await show('text-white');
          assert.equal(await stage.locator('p').evaluate((text) => getComputedStyle(text).color), 'rgb(255, 255, 255)');

          await show('transition-opacity');
          await page.getByRole('button', { name: 'Move it' }).click();
          await page.waitForFunction(() => getComputedStyle(document.querySelector('dialog .stage [data-on]')).opacity === '0.45');

          await show('scroll-smooth');
          await page.getByRole('button', { name: 'Move it' }).click();
          await page.waitForFunction(() => document.querySelector('dialog .stage [data-on]').scrollTop > 100);

          await show('caret-chili-500');
          await page.getByRole('textbox', { name: 'A field' }).fill('Assam');

          await show('pointer-events-none');
          await stage.getByRole('checkbox', { includeHidden: true }).click({ force: true });
          assert.equal(await stage.getByRole('checkbox').isChecked(), false);
          await show('pointer-events-auto');
          await stage.getByRole('checkbox').click();
          assert.equal(await stage.getByRole('checkbox').isChecked(), true);

          for (const name of ['overflow-auto', 'accent-jade-500', 'transition-all']) {
            await show(name);
            const found = await page.evaluate(`${axe}; axe.run('dialog').then(({ violations }) => violations.map(({ id, nodes }) => id + ' ' + nodes[0].html))`);
            assert.deepEqual(found, [], name);
          }
          assert.deepEqual(page.errors, []);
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

        test('the cat and the mice hunt for five minutes, and stand still when the rain does', async (t) => {
          const page = await open('/');
          await scene(page);
          // The cat is drawn with WebGL 2. A browser without it gets the mice only.
          if (!(await page.evaluate(() => Boolean(document.querySelector('.rain').scene.view().cat)))) return t.skip('no WebGL 2 here');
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
          const button = page.locator('.theme > summary');
          const theme = () => page.evaluate(() => document.documentElement.dataset.theme);
          assert.equal(await cat(page), 0);
          // The first time from another page, and then one more time.
          for (const time of [1, 2]) {
            await page.locator('a.brand').click();
            await scene(page);
            assert.equal(await cat(page), 2);
            await page.locator('[data-dock-app=settings]').click();
            await page.locator('.mac-win.is-open').waitFor();
            await button.click();
            await page.locator(`[data-theme-pick=${time === 1 ? 'dark' : 'device'}]`).click();
            await page.keyboard.press('/');
            await page.locator('.press-search .field input').fill('doctor');
            await page.locator('.spot-hit').first().waitFor();
            await page.keyboard.press('Escape');
            if (time === 1) await page.locator('.top-nav a').first().click();
            else await page.goBack();
            await away();
            // The header stays as it is, and the search finds guides.
            assert.equal(await theme(), time === 1 ? 'dark' : 'device');
            await button.click();
            await page.locator('[data-theme-pick=light]').click();
            assert.equal(await theme(), 'light');
            await page.keyboard.press('/');
            await page.locator('.press-search .field input').fill('ui button');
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
          await page.locator('header .tools details.menu:not(.theme) > summary').click();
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
          const parts = await page.locator('.foot a[href*="/project#"]').evaluateAll((links) => links.map((link) => link.hash.slice(1)));
          assert.ok(parts.includes('feedback'));
          assert.deepEqual(await page.evaluate((ids) => ids.filter((id) => !document.getElementById(id)), parts), []);
          // It has no live example. The next page has one, and brings its script along.
          await page.locator('nav.side a[href="/start/"]:visible').first().click();
          await page.locator('[data-live] > *').first().waitFor();
          const looks = () => page.evaluate(() => document.documentElement.dataset.theme);
          const seen = [];
          for (const pick of ['light', 'dark', 'device']) {
            await page.locator('.theme > summary').click();
            await page.locator(`[data-theme-pick=${pick}]`).click();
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
            await page.locator('.press-search .field input').fill(words);
            const hit = page.locator('.press-search .hit').first();
            await hit.locator('b', { hasText: / · / }).waitFor();
            return [await hit.locator('b').textContent(), await hit.getAttribute('href')];
          };
          assert.deepEqual(await first('ui button'), ['Button · ui', 'http://localhost:4436/docs/button/']);
          assert.deepEqual(await first('from tailwind css'), ['Coming from Tailwind · css', 'http://localhost:4432/docs/from-tailwind/']);
          // A message of js leads to what it means.
          await page.locator('.press-search .field input').fill('Maximum update depth');
          await page.locator('.press-search .hit[href*=":4433/docs/errors/"]').first().waitFor();
          // Our own pages are still there.
          await page.locator('.press-search .field input').fill('order desk');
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
          await page.locator('.press-search .field input').fill('ছোট app');
          await page.locator('.press-search .hit[href="/bn/start/"]').first().waitFor();
          await page.locator('.press-search .field input').fill('ui button');
          await page.locator('.press-search .hit', { hasText: 'Button · ui' }).first().waitFor();
          await page.keyboard.press('Escape');
          await page.locator('a.brand').click();
          await scene(page);
          assert.equal(await cat(page), 2);
          assert.equal(await page.locator('[data-action-slot=start] a').getAttribute('href'), '/bn/start/');
          assert.deepEqual(page.errors, []);
        });

        test('the settings of the dock and the menu in the header show the same theme', async () => {
          const page = await open('/', { colorScheme: 'light' });
          await page.waitForFunction(() => window.__macos);
          await page.evaluate(() => window.__macos.openWindow('settings', { instant: true }));
          await page.locator('[data-os-tab=appearance]').click();
          await page.locator('[data-os-theme=dark]').click();
          assert.equal(await page.locator('[data-theme-pick=dark]').getAttribute('aria-pressed'), 'true');
          await page.locator('.theme > summary').click();
          await page.locator('[data-theme-pick=light]').click();
          await page.locator('[data-os-theme=light].on').waitFor();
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
              for (const root of document.querySelectorAll('.mac-win.is-open, .mac-dock, .press-search .hits')) {
                for (const each of [root, ...root.querySelectorAll('*')]) {
                  if (each.closest('#bshScreen, pre, .os-kbd, .spot-hit [lang=en]')) continue;
                  for (const name of ['aria-label', 'title', 'placeholder']) see(each.getAttribute(name) ?? '');
                  for (const node of each.childNodes) if (node.nodeType === 3) see(node.data);
                }
              }
              return found;
            });
          // The editor has no words in Bangla yet.
          const NAMES = ['A block editor for any framework, or none. The result is plain JSON.', 'Show Git Branch in Prompt', 'Open · Add · Theme · Icons · Doctor · Clear · Restart · Quit'];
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
          await page.locator('.press-search .field input').fill('auth');
          await page.locator('.spot-hit').first().waitFor();
          await page.locator('.press-search .field input').fill('doctor');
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

        test('the button of the header opens the search of the home page with its suggestions, the first time too', async () => {
          const page = await open('/');
          await page.waitForFunction(() => window.__macos);
          for (const _ of [1, 2]) {
            await page.locator('header [data-search-button]').click();
            await page.waitForLoadState('networkidle'); // the search of the other pages could come, and empty the list
            await page.waitForTimeout(300);
            assert.equal(await page.locator('.spot-hit:visible').count(), 7);
            await page.keyboard.press('Escape');
          }
          assert.deepEqual(page.errors, []);
        });

        test('the dock installs a package as its guide does, and its search finds the guides of all sites', async () => {
          const page = await open('/');
          await scene(page);
          const app = (id) => page.evaluate((id) => window.__macos.openWindow(id, { instant: true }), id);
          const guide = (id) => readFileSync(join(here, { js: '../../js/docs/start.md', press: '../../press/docs/getting-started.md', cli: 'docs/home/cli.md' }[id] ?? `${id}/pages/start.md`), 'utf8');
          for (const [at, manager] of ['npm', 'pnpm', 'yarn', 'bun'].entries()) {
            await app('settings');
            await page.evaluate(() => window.__macos.setSettingsTab('shell'));
            await page.locator(`[data-os-pm="${at}"]`).click();
            await app('packages');
            const rows = await page.locator('#pkgMain .os-row').evaluateAll((all) => all.map((row) => [row.querySelector('.pkg-row-name').textContent.split('/')[1], row.querySelector('[data-copy-pkg]').dataset.copyPkg]));
            assert.equal(rows.length, 9);
            for (const [id, command] of rows) {
              const lines = command.split('\n');
              assert.ok(lines.length > 0 && lines.every((line) => line.startsWith(`${manager} `)), command);
              for (const line of lines) assert.ok(guide(id).includes(`\n${line}\n`), `${id}: ${line}`);
            }
          }
          const row = (id) => page.locator('#pkgMain .os-row', { has: page.getByText(`@brishstack/${id}`, { exact: true }) });
          await row('ui').getByText('Comes with css, icons, js, primitives, signals, web').waitFor();
          await row('editor').getByText('Comes with icons, js, primitives, signals, web').waitFor();
          await row('router').getByText('Needs no other package · Optional: js, signals, web').waitFor();
          assert.match(await row('press').getByRole('link', { name: 'Start' }).getAttribute('href'), /\/docs\/getting-started\/$/);

          // What the terminal says about a package is the same, and the sample project uses what there is.
          await app('cli');
          for (const command of ['bstack add ui', 'cat vite.config.ts', 'cat src/app.css']) await page.evaluate((command) => window.__macos.execBsh(command), command);
          const said = await page.locator('#bshScroll').textContent();
          assert.match(said, /Comes along: css · icons · js · primitives · signals · web/);
          assert.match(said, /from '@brishstack\/compiler\/vite'/);
          assert.match(said, /@brishstack\/ui\/theme\.css/);

          await page.evaluate(() => window.__macos.openSearch());
          for (const [words, title, to] of [
            ['tutorial', 'Tutorial · js', '/tutorial/'],
            ['start router', 'Start · router', '/docs/start/'],
            ['not change', 'When the page does not change · js', '/docs/not-updating/'],
            ['words we use', 'Words we use', '/words/'],
          ]) {
            await page.locator('.press-search .field input').fill(words);
            const hit = page.locator('.spot-hit', { has: page.getByText(title, { exact: true }) }).first();
            await hit.waitFor();
            assert.ok((await hit.getAttribute('data-href')).endsWith(to), title);
          }
          // What fits best comes first, not what only says the word somewhere.
          await page.locator('.press-search .field input').fill('signal');
          await page.locator('.spot-hit mark').first().waitFor();
          assert.match(await page.locator('.spot-hit').first().textContent(), /signals?\b/i);
          await page.locator('.press-search .field input').fill('ui');
          await page.locator('.spot-hit[aria-selected=true]', { hasText: '@brishstack/ui' }).waitFor();
          await page.locator('.press-search .field input').fill('zzqqxx');
          await page.locator('.press-search [role=status]', { hasText: 'No guide has all of these words' }).waitFor();
          assert.equal(await page.locator('.spot-hit').count(), 0);
          await page.locator('.press-search .field input').fill('words we use');
          await page.locator('.spot-hit', { hasText: 'Words we use' }).first().click();
          await page.waitForURL('**/words/');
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
              await page.locator('header .tools details.menu:not(.theme) > summary').click();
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
            await page.locator('.press-search .field input').fill(path === '/' ? 'playground' : 'ছোট app');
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
              await page.waitForFunction(() => window.__macos);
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

      if (name === 'js')
        test('each step of the tutorial works with its answer, and keeps what a reader wrote', { timeout: 180_000 }, async () => {
          const page = await open('/tutorial/');
          await page.locator('main').getByRole('link', { name: 'Begin with step 1' }).click();
          const lesson = page.locator('.lesson');
          const code = lesson.getByLabel('Code', { exact: true });
          const frame = page.frameLocator('.lesson iframe:not(.opacity-0)');
          const says = (text) => frame.getByText(text, { exact: true }).first().waitFor();
          const press = (name) => frame.getByRole('button', { name, exact: true }).click();
          const showMe = () => lesson.getByRole('button', { name: 'Show me' }).click();
          /** What to do with the answer of each step, and what it then says. */
          const steps = [
            () => says('What may it be today?'),
            async () => (await press('Add a cup'), await says('1 cups')),
            async () => (await press('Add a cup'), await says('1 cups for 3 euros')),
            async () => (await press('Assam, 3 euros: 0'), await says('Assam, 3 euros: 1'), await says('Sencha, 4 euros: 0')),
            async () => (await press('Assam, 3 euros: 0'), await press('Sencha, 4 euros: 0'), await says('Together: 7 euros')),
            async () => (await press('Oolong, 5 euros: 0'), await says('Together: 5 euros')),
            async () => {
              await press('Assam, 3 euros: 0');
              await frame.getByLabel('New tea').fill('Yunnan');
              await frame.getByLabel('New tea').press('Enter');
              await says('Yunnan, 3 euros: 0');
              await says('Assam, 3 euros: 1');
            },
            async () => (await press('Take out Assam'), await press('Take out Sencha'), await says('All sold. Add a new tea.')),
            async () => (await says('Open for 1 s'), await press('Close the shop'), await says('Closed'), await press('Open the shop'), await says('Open for 0 s')),
            async () => (await press('Assam, 3 euros: 0'), await says('Together: 3 euros'), await press('Take out Assam'), await says('Together: 0 euros')),
            async () => (await says('Asking for the tea of today …'), await says('Today: Darjeeling')),
            async () => (await press('Nobody answered. Ask again'), await says('Today: Darjeeling')),
          ];
          for (const [i, use] of steps.entries()) {
            await page.locator('h1', { hasText: `${i + 1}. ` }).waitFor();
            await lesson.scrollIntoViewIfNeeded();
            await frame.locator('h1').waitFor(); // where the step begins works too
            await showMe();
            await lesson.getByRole('button', { name: 'Back to my code' }).waitFor();
            await use();
            assert.equal(await lesson.locator('[data-problem]').textContent(), '', `step ${i + 1}`);
            if (i < steps.length - 1) await page.locator('main a[rel=next]').click();
          }

          // A mistake, with its line. Then away and back: the text is still there, and can be put back.
          await page.locator('main a[rel=prev]').click();
          await page.locator('h1', { hasText: '11. ' }).waitFor();
          await code.fill('const a = 1;\nexport default () => <p>Hello</b>;');
          await lesson.getByText(/^Line 2: /).waitFor();
          await code.fill('export default () => <p>My own</p>;');
          await says('My own');
          await showMe();
          await frame.locator('h1').waitFor();
          await lesson.getByRole('button', { name: 'Back to my code' }).click();
          await says('My own');
          await page.locator('main a[rel=prev]').click();
          await page.locator('h1', { hasText: '10. ' }).waitFor();
          await page.locator('main a[rel=next]').click();
          await says('My own');
          await lesson.getByRole('button', { name: 'Reset' }).click();
          await frame.locator('h1').waitFor();
          assert.deepEqual(page.errors, []);
        });

      if (name === 'js' || name === 'docs')
        test('the parts of the tutorial and of the playground can be made larger, but none gets lost', async () => {
          const inTutorial = name === 'js';
          const page = await open(inTutorial ? '/tutorial/05-tell-the-parent/' : '/playground/', { viewport: { width: 1440, height: 900 } });
          const names = inTutorial ? ['Width of the text', 'Size of the code'] : ['Width of the code'];
          const bar = (name) => page.getByRole('separator', { name });
          const at = async (name) => (await bar(name).boundingBox()).x;
          const drag = async (name, to) => {
            const { x, y, width, height } = await bar(name).boundingBox();
            await page.mouse.move(x + width / 2, y + height / 2);
            await page.mouse.down();
            await page.mouse.move(to, y + height / 2, { steps: 8 });
            await page.mouse.up();
          };
          await page.locator('iframe[title=Result]:not(.opacity-0)').first().waitFor();
          for (const name of names) {
            const before = await at(name);
            await drag(name, before + 120);
            assert.ok(Math.abs((await at(name)) - before - 120) < 12, `${name} did not follow`);
            await drag(name, 0);
            const least = await at(name);
            await drag(name, 1440);
            const most = await at(name);
            assert.ok(least >= 250 && most <= 1440 - 280 && most > least, `${name} goes from ${least} to ${most}`);
            await bar(name).focus();
            await page.keyboard.press('ArrowLeft');
            assert.ok((await at(name)) < most, `${name} does not follow the keys`);
            await page.keyboard.press('Home'); // room for the next one
            // The other parts take their new sizes a frame later.
            await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
          }
          const wide = () => page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
          assert.equal(await wide(), 0);
          if (inTutorial) {
            // It stays for the next step. In a smaller window all parts still fit.
            const kept = await at('Width of the text');
            await page.locator('main a[rel=next]').click();
            await page.locator('h1', { hasText: '6. ' }).waitFor();
            await bar('Width of the text').waitFor();
            assert.ok(Math.abs((await at('Width of the text')) - kept) < 2);
            await page.setViewportSize({ width: 1024, height: 700 });
            await page.waitForFunction(() => document.querySelector('.lesson').clientWidth >= 400);
            await page.waitForFunction(() => document.querySelector('.tut-text').clientWidth >= 270);
            assert.equal(await wide(), 0);
            await page.setViewportSize({ width: 390, height: 800 });
            await bar('Width of the text').waitFor({ state: 'detached' });
            assert.equal(await wide(), 0);
          }
          assert.deepEqual(page.errors, []);
        });

      if (name === 'js')
        test('the tutorial tells whether a step is right, and what is missing if not', { timeout: 300_000 }, async () => {
          const dir = join(here, 'js/tutorial/steps');
          const files = Array.from({ length: 13 }, (_, i) => readFileSync(join(dir, `${String(i).padStart(2, '0')}.tsx`), 'utf8'));
          const page = await open('/tutorial/');
          const lesson = page.locator('.lesson');
          const code = lesson.getByLabel('Code', { exact: true });
          const answer = lesson.locator('[data-answer]');
          const dot = (step) => page.locator(`.tut-bar [data-step="${step}"]`);
          const check = async (starts) => {
            await lesson.getByRole('button', { name: 'Check my work' }).click();
            await answer.getByText(/^(Not yet|✓ Correct)/).waitFor({ timeout: 25_000 });
            const text = await answer.textContent();
            assert.ok(text.startsWith(starts), `${page.url()} says: ${text}`);
            return text;
          };
          /** Changes something in the answer of a step. */
          const but = (step, ...changes) =>
            changes.reduce((text, [from, to]) => {
              assert.ok(text.includes(from), `step ${step} has no ${from}`);
              return text.replaceAll(from, to);
            }, files[step]);
          /** Mistakes that many make, and what the page says about each. */
          const mistakes = {
            1: [[but(1, ['<p>What may it be today?</p>', '']), 'The line below it is missing.']],
            2: [[but(2, ['setCups(cups() + 1)', 'cups() + 1']), 'does not say 1.']],
            3: [[but(3, ['() => cups() * 3', 'cups() * 3'], ['price()', 'price']), 'does not say 3 euros.']],
            4: [[but(4, ['  const [cups, setCups] = signal(0);\n', ''], ['function Tea', 'const [cups, setCups] = signal(0);\nfunction Tea']), 'Sencha counted too.']],
            5: [[but(5, ['name="Sencha" price={4} onOrder={add}', 'name="Sencha" price={4} onOrder={() => {}}']), 'the total is not 7.']],
            7: [
              [but(7, ['    event.preventDefault();\n', '']), 'load the whole page again.'],
              [but(7, ["    setName('');\n", '']), 'the field still has its name.'],
            ],
            8: [[but(8, ['fallback={<p>All sold. Add a new tea.</p>}', '']), 'the page says nothing about it.']],
            9: [[but(9, ['    onCleanup(() => clearInterval(timer));\n', '']), 'its timer runs on, unseen.']],
            11: [[but(11, ['fallback={<p>Asking for the tea of today …</p>}', '']), 'nothing says that it is on its way.']],
            12: [[but(12, ['onClick={reset}', '']), 'the tea of the day does not come.']],
          };
          await page.locator('main').getByRole('link', { name: 'Begin with step 1' }).click();
          for (let step = 1; step <= 12; step++) {
            await page.locator('h1', { hasText: `${step}. ` }).waitFor();
            await lesson.waitFor();
            assert.match(await check('Not yet: '), /Hint: /, `the start of step ${step}`);
            for (const [text, says] of mistakes[step] ?? []) {
              await code.fill(text);
              assert.ok((await check('Not yet: ')).includes(says), `step ${step} should say “${says}”: ${await answer.textContent()}`);
            }
            assert.notEqual(await dot(step).getAttribute('data-state'), 'done');
            await code.fill(files[step]);
            await check('✓ Correct! ');
            assert.equal(await dot(step).getAttribute('data-state'), 'done');
            assert.equal(await page.locator('[data-done]').textContent(), `${step} done`);
            if (step < 12) await lesson.getByRole('link', { name: 'Next step' }).click();
          }
          assert.match(await answer.textContent(), /All 12 steps done/);
          assert.equal(await lesson.getByRole('link', { name: 'Start your own project' }).getAttribute('href'), '/docs/start/');

          // All of it is still there after a reload, until the reader begins again.
          await page.reload();
          assert.equal(await code.inputValue(), files[12]);
          assert.equal(await dot(1).getAttribute('data-state'), 'done');
          await page.locator('.top-nav').getByRole('link', { name: 'Tutorial' }).click();
          await page.getByText('All 12 steps done').waitFor();
          await page.getByRole('button', { name: 'Start from the beginning' }).click();
          await page.locator('main').getByRole('link', { name: 'Begin with step 1' }).click();
          await page.locator('h1', { hasText: '1. ' }).waitFor();
          assert.equal(await code.inputValue(), files[0]);

          // The answer of the page counts as seen. The reader's own way of writing it counts as done.
          await lesson.getByRole('button', { name: 'Show me' }).click();
          await check('✓ Correct! ');
          assert.equal(await dot(1).getAttribute('data-state'), 'seen');
          assert.equal(await page.locator('[data-done]').textContent(), '0 done');
          await code.fill('export default () => <div><h2>Tea Orders</h2><div>What may it be today</div></div>;');
          await check('✓ Correct! ');
          assert.equal(await dot(1).getAttribute('data-state'), 'done');
          await code.fill('export default () => <p>Hello</b>;');
          assert.ok((await check('Not yet: ')).includes('mistake in line 1'));
          assert.deepEqual(page.errors, []);
        });

      if (name === 'js')
        test('the examples of the guides on building pages do what the text beside them says', async () => {
          let page;
          const live = (at) => page.locator('[data-live]').nth(at);
          const press = (at, name) => live(at).getByRole('button', { name, exact: true }).click();
          const says = (at, text) => live(at).getByText(text, { exact: true }).first().waitFor();

          page = await open('/docs/forms/');
          await live(0).scrollIntoViewIfNeeded();
          await live(0).getByLabel('Note for the shop').fill('No sugar');
          await says(0, '32 letters left');
          await press(0, 'Clear');
          await says(0, '40 letters left');
          assert.equal(await live(0).getByLabel('Note for the shop').inputValue(), '');
          await live(1).scrollIntoViewIfNeeded();
          await says(1, 'A small Darjeeling with milk.');
          await live(1).getByLabel('Tea').selectOption('Sencha');
          await live(1).getByLabel('large').check();
          await live(1).getByLabel('With milk').uncheck();
          await says(1, 'A large Sencha.');
          await live(2).scrollIntoViewIfNeeded();
          await press(2, 'Order');
          await says(2, 'Write your name.');
          await live(2).getByLabel('Name').fill('Ada');
          await live(2).getByLabel('Name').press('Enter');
          await says(2, 'Ordered: 1 bags for Ada');
          assert.equal(await live(2).getByLabel('Name').inputValue(), '');
          assert.deepEqual(page.errors, []);

          page = await open('/docs/async/');
          await live(0).scrollIntoViewIfNeeded();
          await says(0, 'Tea number 1');
          await press(0, 'Next tea');
          await says(0, 'Tea number 2');
          await press(0, 'Next tea');
          await says(0, 'This tea is sold out.');
          await press(0, 'Back to the first');
          await says(0, 'Tea number 1');
          await press(0, 'Next tea');
          await says(0, 'Tea number 2');

          page = await open('/docs/sharing/');
          await live(0).scrollIntoViewIfNeeded();
          await press(0, 'Window: 0 cups');
          await says(0, 'Window: 1 cups');
          await says(0, 'Garden: 0 cups');
          assert.deepEqual(page.errors, []);

          page = await open('/docs/store/');
          await live(0).scrollIntoViewIfNeeded();
          await press(0, 'Sencha: 1');
          await says(0, 'Sencha: 2');
          await says(0, 'Assam: 2');
          await says(0, 'Together: 4 bags');
          assert.deepEqual(page.errors, []);

          page = await open('/docs/recipes/');
          await live(0).scrollIntoViewIfNeeded();
          await live(0).getByLabel('Search').pressSequentially('Assam');
          await says(0, 'Searching for: Assam');
          await live(1).scrollIntoViewIfNeeded();
          await chooseDevice(page, live(1), 'Phone, 390 px');
          await live(1).frameLocator('iframe').getByText('This window is 390 pixels wide.').waitFor();
          await live(2).scrollIntoViewIfNeeded();
          await says(2, '3 bags in the basket');
          assert.equal(await live(2).getByText('Take out all teas?').isVisible(), false);
          await press(2, 'Empty the basket');
          await says(2, 'Take out all teas?');
          await page.keyboard.press('Escape');
          await live(2).getByRole('dialog').waitFor({ state: 'hidden' });
          await says(2, '3 bags in the basket');
          await press(2, 'Empty the basket');
          const sizes = await live(2).locator('dialog form').evaluate((box) => [getComputedStyle(box).padding, getComputedStyle(box).width]);
          assert.deepEqual(sizes, ['20px', '288px']);
          await press(2, 'Take out');
          await live(2).getByRole('dialog').waitFor({ state: 'hidden' });
          await says(2, '0 bags in the basket');
          await live(3).scrollIntoViewIfNeeded();
          await press(3, 'Strong tea');
          assert.match(await live(3).getByRole('button').getAttribute('class'), /\bbtn\b.*\bunderline\b/);
          await live(4).scrollIntoViewIfNeeded();
          await says(4, 'Assam');
          await press(4, 'Next tea');
          await says(4, 'Sencha');
          assert.deepEqual(page.errors, []);
        });

      if (name === 'primitives') {
        const see = async (page, at, first = 'button, input') => {
          const live = page.locator('[data-live]').nth(at);
          await live.scrollIntoViewIfNeeded();
          await live.locator(first).first().waitFor();
          return live;
        };

        test('the keyboard view tells what each key changes, and what is read out', async () => {
          const page = await open('/docs/keyboard/');
          const live = await see(page, 0, '.view-stage button');
          const choose = async (component) => {
            await live.getByRole('combobox', { name: 'Component' }).click();
            await page.getByRole('option', { name: component, exact: true }).click();
            await live.getByText(`The keys of ${component}`, { exact: true }).waitFor();
          };
          const told = (text) => live.locator('.view-told').getByText(text, { exact: true }).waitFor();
          const pressed = (text) => live.locator('.view-keys li').first().getByText(text, { exact: true }).waitFor();

          await live.locator('.view-stage button').first().focus();
          await told('Medium, closed, opens a list box');
          await page.keyboard.press('ArrowDown');
          await pressed('focus on Medium, option');
          await pressed('aria-expanded="true" on combo box');
          await page.keyboard.press('Escape');
          await pressed('focus on Size, combo box');

          await choose('Combobox');
          await live.locator('.view-stage input').first().focus();
          await page.keyboard.press('ArrowDown');
          await told('Country');
          await told('Bangladesh, option, not selected');

          await choose('Dialog');
          await live.locator('.view-stage button').focus();
          await page.keyboard.press('Enter');
          await pressed('focus on Name, text field');
          await page.keyboard.press('Escape');
          await pressed('focus on Edit profile, button');
          assert.deepEqual(page.errors, []);
        });

        test('each component of the keyboard view can be shown', async () => {
          const page = await open('/docs/keyboard/');
          const live = await see(page, 0, '.view-stage button');
          const box = live.getByRole('combobox', { name: 'Component' });
          await box.click();
          const names = await page.getByRole('option').allTextContents();
          await page.keyboard.press('Escape');
          assert.ok(names.length > 30, `only ${names.length}`);
          for (const each of names) {
            await box.click();
            await page.getByRole('option', { name: each, exact: true }).click();
            await live.getByText(`The keys of ${each}`, { exact: true }).waitFor();
            await live.locator('.view-stage > *').first().waitFor({ state: 'attached' });
          }
          assert.deepEqual(page.errors, []);
        });

        test('the examples of the guides do what the text says', async () => {
          let page = await open('/docs/forms/');
          let live = await see(page, 0);
          await live.getByRole('button', { name: 'Send' }).click();
          await live.getByText('Nothing yet').waitFor();
          await live.getByLabel('Your name').fill('Nadia');
          await live.getByLabel('Sencha').click();
          await live.getByLabel('As a gift').click();
          await live.getByRole('button', { name: 'Send' }).click();
          await live.getByText('who=Nadia bags=2 tea=sencha gift=on').waitFor();
          await live.getByRole('button', { name: 'Start again' }).click();
          await live.getByRole('radio', { name: 'Assam', checked: true }).waitFor();
          assert.deepEqual(page.errors, []);

          page = await open('/docs/movement/');
          live = await see(page, 0);
          await live.getByRole('button', { name: 'Send the order' }).click();
          const window = page.getByRole('dialog', { name: 'Send it now?' });
          await window.waitFor();
          await page.waitForFunction(() => getComputedStyle(document.querySelector('[role=dialog]')).opacity === '1');
          await page.keyboard.press('Escape');
          // It is still there while it leaves.
          assert.equal(await page.locator('[role=dialog][data-state=closed]').count(), 1);
          await window.waitFor({ state: 'detached' });
          live = await see(page, 1);
          const body = live.getByText('It grows in the north east');
          await live.getByRole('button', { name: 'About Assam' }).click();
          await body.waitFor({ state: 'detached' });
          await live.getByRole('button', { name: 'About Assam' }).click();
          await body.waitFor();
          assert.deepEqual(page.errors, []);

          page = await open('/docs/languages/');
          live = await see(page, 0);
          const cups = live.getByRole('slider');
          await cups.focus();
          await page.keyboard.press('ArrowLeft');
          assert.equal(await cups.getAttribute('aria-valuenow'), '31');
          await live.getByRole('button', { name: 'English' }).click();
          await live.getByRole('slider', { name: 'Cups' }).focus();
          await page.keyboard.press('ArrowLeft');
          assert.equal(await cups.getAttribute('aria-valuenow'), '29');
          assert.deepEqual(page.errors, []);

          page = await open('/docs/state/');
          live = await see(page, 0);
          await live.getByRole('switch', { name: 'You keep this one' }).click();
          await live.getByRole('button', { name: 'Yours is on' }).click();
          assert.equal(await live.getByRole('switch', { name: 'You keep this one' }).getAttribute('aria-checked'), 'false');
          assert.deepEqual(page.errors, []);
        });
      }

      if (name === 'icons') {
        test('the gallery leads to the page of an icon, which has its files, its code and the others of its group', async () => {
          const page = await open('/docs/all/');
          await page.getByRole('searchbox', { name: 'Search the icons' }).fill('bin');
          await page.getByRole('button', { name: 'trash', exact: true }).click();
          await page.getByRole('link', { name: 'Its page' }).click();
          await page.waitForURL('**/icon/trash/');
          await page.getByRole('heading', { level: 1, name: 'trash' }).waitFor();
          const file = page.getByRole('link', { name: 'Save the SVG in fill' });
          assert.equal(await file.getAttribute('download'), 'trash-fill.svg');
          assert.match(decodeURIComponent(await file.getAttribute('href')), /^data:image\/svg\+xml,<svg .*fill="currentColor".*<\/svg>$/);
          await page.getByRole('tab', { name: 'SVG stroke' }).click();
          await page.getByRole('tabpanel', { name: 'SVG stroke' }).getByText('M12 11.25v5.25').waitFor();
          await page.locator('.ip-near').getByRole('link', { name: 'copy', exact: true }).click();
          await page.waitForURL('**/icon/copy/');
          await page.getByRole('heading', { level: 1, name: 'copy' }).waitFor();
          assert.deepEqual(page.errors, []);
        });
      }
      if (name === 'router') {
        const examples = (page) => {
          const live = (at) => page.locator('[data-live]').nth(at);
          return {
            live,
            async see(at) {
              await live(at).scrollIntoViewIfNeeded();
              await live(at).locator('a, button, iframe').first().waitFor();
            },
            link: (at, name) => live(at).getByRole('link', { name, exact: true }).click(),
            press: (at, name) => live(at).getByRole('button', { name, exact: true }).click(),
            says: (at, text) => live(at).getByText(text).first().waitFor(),
          };
        };

        test('the examples of the guides open their pages, and leave the address and title of the page alone', async () => {
          let page = await open('/docs/routes/');
          let { live, see, link, press, says } = examples(page);
          const title = await page.title();
          await see(0);
          await says(0, 'route /teas/:id');
          await link(0, 'New');
          await says(0, 'route /teas/new');
          await link(0, 'A file');
          await says(0, 'params {"path":"2026/rain.pdf"}');
          await see(1);
          await live(1).getByLabel('A note').fill('stays');
          await link(1, 'Address');
          await says(1, '12 Garden Road');
          assert.equal(await live(1).getByLabel('A note').inputValue(), 'stays');
          assert.equal(new URL(page.url()).pathname, '/docs/routes/');
          assert.equal(await page.title(), title);
          assert.deepEqual(page.errors, []);

          page = await open('/docs/moving/');
          ({ live, see, link, press, says } = examples(page));
          await see(0);
          await press(0, 'Next order');
          await says(0, '/orders/43?page=2');
          await press(0, 'Back');
          await says(0, 'Order 42');
          await see(1);
          await live(1).getByLabel('Note').fill('Three bags');
          await link(1, 'Teas');
          await press(1, 'Stay');
          assert.equal(await live(1).getByLabel('Note').inputValue(), 'Three bags');
          await link(1, 'Teas');
          await press(1, 'Leave');
          await says(1, 'The teas.');
          assert.deepEqual(page.errors, []);

          page = await open('/docs/loading/');
          ({ live, see, link, press, says } = examples(page));
          await see(0);
          await link(0, 'Assam');
          await says(0, 'Loading …');
          await says(0, 'Strong and malty.');
          await link(0, 'Sencha');
          await says(0, 'The server said 503');
          await press(0, 'Try again');
          await says(0, 'Fresh and grassy.');
          await link(0, 'Coffee');
          await says(0, 'We have no such tea.');
          await see(1);
          await live(1).getByRole('link', { name: 'Gets ready first' }).hover();
          await says(1, 'Loaded so far: 1');
          await page.waitForTimeout(1100);
          await link(1, 'Gets ready first');
          await live(1).getByText('This one was ready.').waitFor({ timeout: 400 });
          assert.equal(await live(1).getByText('Loaded so far: 1').count(), 1);
          assert.deepEqual(page.errors, []);
        });

        test('the examples about links, sign-in and other frameworks do what the text says', async () => {
          let page = await open('/docs/pages/');
          let { live, see, link, press, says } = examples(page);
          await see(0);
          await link(0, 'Orders');
          await says(0, 'Three orders');
          await see(1);
          const marked = () => live(1).getByRole('link').evaluateAll((all) => all.map((a) => [a.textContent, a.getAttribute('aria-current'), a.hasAttribute('data-active')]));
          assert.deepEqual(await marked(), [['Home', null, false], ['Orders', null, true], ['Order 42', 'page', true]]);
          await link(1, 'Orders');
          assert.deepEqual(await marked(), [['Home', null, false], ['Orders', 'page', true], ['Order 42', null, false]]);
          assert.deepEqual(page.errors, []);

          page = await open('/docs/');
          ({ live, see, link, press, says } = examples(page));
          await see(0);
          await link(0, 'Sencha');
          await says(0, '/teas/sencha');

          page = await open('/docs/sign-in/');
          ({ live, see, link, press, says } = examples(page));
          await see(0);
          await link(0, 'My orders');
          await says(0, '/sign-in?next=%2Forders');
          await press(0, 'Nadia, a customer');
          await says(0, 'Nadia, you have two orders.');
          assert.equal(await live(0).getByRole('link', { name: 'Prices' }).count(), 0);
          await press(0, 'Sign out');
          await says(0, 'Who are you?');
          await press(0, 'Jonas, from the shop');
          await link(0, 'Prices');
          await says(0, 'Assam: 14');
          assert.deepEqual(page.errors, []);

          page = await open('/');
          const small = page.getByRole('navigation', { name: 'The small app' });
          await page.getByRole('heading', { name: 'The same app, in your framework' }).scrollIntoViewIfNeeded();
          await small.getByRole('link', { name: 'Assam' }).click();
          await page.getByText('A cup of assam', { exact: true }).waitFor();
          assert.equal(new URL(page.url()).pathname, '/');

          page = await open('/docs/any-framework/');
          ({ live, see, link, press, says } = examples(page));
          await see(0);
          await says(0, 'A cup of assam');
          await press(0, '/nowhere');
          await says(0, 'Nothing here');
          await press(0, '/teas/sencha');
          await says(0, 'A cup of sencha');

          page = await open('/docs/components/');
          ({ live, see, link, press, says } = examples(page));
          await see(0);
          await says(0, 'Tea, sorted.');
          await link(0, 'Sencha');
          await says(0, 'A cup of sencha.');
          assert.deepEqual(page.errors, []);

          page = await open('/docs/after-a-move/');
          await examples(page).see(0);
          const inside = page.locator('iframe').first().contentFrame();
          await inside.getByRole('link', { name: 'To the garden' }).click();
          const heading = inside.getByRole('heading', { name: 'The garden' });
          await heading.waitFor();
          assert.deepEqual(await heading.evaluate((h1) => [document.activeElement === h1, scrollY]), [true, 0]);
          assert.deepEqual(page.errors, []);
        });

        test('each recipe works', async () => {
          const page = await open('/docs/recipes/');
          const { live, see, link, press, says } = examples(page);
          await see(0);
          await live(0).getByLabel('Name').pressSequentially('s');
          await says(0, '/teas?name=s');
          await link(0, 'green');
          await says(0, '/teas?kind=green&name=s');
          assert.deepEqual(await live(0).getByRole('listitem').allTextContents(), ['Sencha', 'Sylhet green']);
          await see(1);
          await link(1, '5');
          await says(1, 'Order 23');
          assert.equal(await live(1).locator('[aria-current="page"]').textContent(), '5');
          await see(2);
          await link(2, 'sencha');
          await says(2, 'Fresh and grassy.');
          await link(2, 'Close');
          await says(2, 'Choose a tea.');
          await see(3);
          await link(3, 'Letters');
          await says(3, 'What we may write');
          await see(4);
          assert.deepEqual(await live(4).getByRole('navigation').getByRole('link').allTextContents(), ['Shop', 'Teas', 'Tea: assam']);
          await live(4).getByRole('navigation').getByRole('link', { name: 'Teas' }).click();
          assert.deepEqual(await live(4).getByRole('navigation').getByRole('link').allTextContents(), ['Shop', 'Teas']);
          await see(5);
          await link(5, 'The slow report');
          await says(5, 'Here is the report.');
          assert.deepEqual(page.errors, []);
        });

        test('the route viewer shows which routes match, and says what is wrong with them', async () => {
          const page = await open('/docs/viewer/');
          const { live, see, press, says } = examples(page);
          await see(0);
          const shown = () => live(0).locator('li[aria-current]').allTextContents();
          assert.deepEqual(await shown(), ['/', '/teas', '/:id']);
          await says(0, 'assam');
          await press(0, '/teas/new');
          assert.deepEqual(await shown(), ['/', '/teas', '/new']);
          await live(0).getByLabel('Address', { exact: true }).fill('/files/a/b');
          assert.deepEqual(await shown(), ['/', '/files/*path']);
          await live(0).getByLabel('Your routes').fill('/a/:x\n/a/:y');
          await says(0, '"/a/:x" and "/a/:y" cannot be told apart.');
          await live(0).getByLabel('Your routes').fill('/a\n  /:x');
          await says(0, 'No route has this address');
          await live(0).getByText('These routes as code').click();
          await says(0, "route('/:x', { view: Page })");
          await live(0).getByRole('combobox', { name: 'Start from' }).click();
          await page.getByRole('option', { name: 'Two that clash' }).click();
          await says(0, 'cannot be told apart');
          assert.deepEqual(page.errors, []);
        });
      }

      test('the header is the same on every site: its menu changes the theme, and the playground is near', async () => {
        const page = await open('/', { colorScheme: 'light' });
        const theme = () => page.evaluate(() => [document.documentElement.dataset.theme, localStorage.getItem('press-theme')]);
        const menu = page.locator('header .theme');
        const before = await theme();
        assert.equal(await menu.locator('[aria-pressed=true]').getAttribute('data-theme-pick'), 'device');
        await menu.locator('summary').click();
        await menu.locator('ul').waitFor();
        assert.deepEqual(await theme(), before);
        await page.keyboard.press('Escape');
        await menu.locator('ul').waitFor({ state: 'hidden' });
        await menu.locator('summary').click();
        await menu.locator('[data-theme-pick=dark]').click();
        assert.deepEqual(await theme(), ['dark', 'dark']);
        await menu.locator('ul').waitFor({ state: 'hidden' });
        await page.reload();
        assert.deepEqual(await theme(), ['dark', 'dark']);
        assert.equal(await menu.locator('[aria-pressed=true]').getAttribute('data-theme-pick'), 'dark');
        await page.locator('.top-nav a').first().click();
        await page.locator('main .guide:not(.front)').waitFor();
        assert.deepEqual(await theme(), ['dark', 'dark']);
        assert.equal(await page.locator('.top-nav a', { hasText: 'Playground' }).count(), 1);
        assert.deepEqual(page.errors, []);
      });

      if (name === 'press')
        test('the example of the home page keeps the text and its page together, and Back leaves the site', async () => {
          const page = await open('/docs/getting-started/');
          await page.locator('a.brand').click();
          const example = page.locator('[data-live]').first();
          await example.scrollIntoViewIfNeeded();
          const frame = page.frameLocator('[data-live] iframe');
          const both = async (title) => {
            await page.waitForFunction((title) => document.querySelector('[data-live] textarea')?.value.startsWith(`# ${title}`), title);
            await frame.getByRole('heading', { level: 1, name: title }).waitFor();
          };
          const press = (label) => example.getByRole('button', { name: label, exact: true }).click();
          await both('Your first cup');
          await press('Tables');
          await both('Water');
          await press('Live example');
          await both('A button that counts');
          await frame.getByRole('button', { name: '2 cups' }).click();
          await frame.getByRole('button', { name: '3 cups' }).waitFor();
          await page.goBack();
          await page.waitForURL('**/docs/getting-started/');
          await page.locator('a.brand').click();
          await example.scrollIntoViewIfNeeded();
          await both('Your first cup');
          // A link in the page brings its text along, and the button of the first guide leads back.
          await frame.getByRole('link', { name: 'water', exact: true }).click();
          await both('Water');
          assert.equal(await example.locator('[aria-pressed=true]').textContent(), 'Tables');
          await press('Text and lists');
          await both('Your first cup');
          assert.deepEqual(page.errors, []);
        });

      if (name === 'press')
        test('a reader can write in the example of the home page, and sees the page and what is wrong with it', async () => {
          const page = await open('/');
          const example = page.locator('[data-live]').first();
          await example.scrollIntoViewIfNeeded();
          const field = example.locator('textarea');
          const frame = page.frameLocator('[data-live] iframe');
          const title = (name) => frame.getByRole('heading', { level: 1, name }).waitFor();
          const change = async (from, to) => field.fill((await field.inputValue()).replace(from, to));
          await title('Your first cup');
          await field.fill('# Mint\n\n[No](nope.md), <b>bold</b> and [bad](javascript:alert(1)).\n\n```sh tab=npm\nnpm i tea\n```\n\n```sh tab=pnpm\npnpm add tea\n```\n');
          await title('Mint');
          await example.getByText('docs/index.md:3 there is no "nope.md"').waitFor();
          assert.equal(await frame.locator('.guide b, .guide a[href^=javascript]').count(), 0);
          await frame.getByRole('tab', { name: 'pnpm' }).click();
          await frame.getByText('pnpm add tea').waitFor();

          // The words change, and the example goes on. Its code changes, and it starts again.
          await example.getByRole('button', { name: 'Live example', exact: true }).click();
          await frame.getByRole('button', { name: '2 cups' }).click();
          await change('A button that counts', 'My button');
          await title('My button');
          await frame.getByRole('button', { name: '3 cups' }).waitFor();
          await change('signal(2)', 'signal(40)');
          const run = frame.frameLocator('.run iframe');
          await run.getByRole('button', { name: '40 cups' }).click();
          await run.getByRole('button', { name: '41 cups' }).waitFor();
          assert.equal(await frame.locator('.run iframe').getAttribute('sandbox'), 'allow-scripts allow-forms allow-modals allow-popups');
          await change('return (', 'return <(');
          await frame.locator('.failed').waitFor();
          await example.getByRole('button', { name: 'Reset' }).click();
          await title('A button that counts');
          await frame.getByRole('button', { name: '2 cups' }).waitFor();
          assert.equal(await example.getByRole('button', { name: 'Reset' }).count(), 0);

          // What was written stays while the page is open.
          await example.getByRole('button', { name: 'Text and lists' }).click();
          await title('Mint');
          assert.deepEqual(page.errors, []);
        });

      // The apps have tests of their own, in `examples/*/test`. The shop is another build here: pages without a server.
      if (name === 'docs') {
        test('the example apps open with a click, and Back and a link of their own return to the docs', async () => {
          const page = await open('/');
          const at = async (path, heading) => {
            await page.waitForURL((url) => path.test(url.pathname + url.hash));
            await page.getByRole('heading', { level: 1, name: heading, exact: true }).waitFor();
            // Never an app inside the frame of the docs, nor the other way round.
            assert.equal(await page.locator('a.brand').count(), heading === 'Examples' ? 1 : 0);
          };
          const click = (name) => page.getByRole('link', { name, exact: true }).first().click();
          const docs = [/^\/examples\/$/, 'Examples'];
          // From the home page, without a reload.
          await page.evaluate(() => document.querySelector('a[href$="/examples/"]').click());
          for (const [open, first, inside, second] of [
            ['Open the office', [/^\/examples\/dashboard\/(#\/)?$/, 'Overview'], 'Customers', [/#\/customers$/, 'Customers']],
            ['Open the staff room', [/^\/examples\/admin\/#\/sign-in/, 'Sign in'], undefined, []],
            ['Open the shop', [/^\/examples\/shop\/$/, 'Tea from near and far'], 'Teas', [/shop\/teas\/?$/, 'All teas']],
          ]) {
            await at(...docs);
            await click(open);
            await at(...first);
            if (inside) {
              await click(inside);
              await at(...second);
              await page.goBack();
              await at(...first);
            }
            await page.goBack();
            await at(...docs);
            await page.goForward();
            await at(...first);
            await click('Back to the docs');
          }
          await at(...docs);
          assert.deepEqual(page.errors, []);
        });

        test('the example apps open at an address inside them', async () => {
          const page = await open('/examples/');
          const heading = (text) => page.getByRole('heading', { level: 1, name: text }).waitFor();
          const start = new URL('/examples/', page.url());
          await page.goto(new URL('dashboard/#/stock', start).href);
          await heading('Stock');

          await page.goto(new URL('shop/teas/assam/', start).href);
          await page.getByRole('button', { name: 'Add for ৳450' }).click();
          await page.getByRole('link', { name: /Basket/ }).click();
          await page.getByRole('link', { name: 'Check out' }).click();
          await page.getByLabel('Name').fill('Nadia');
          await page.getByLabel('Mobile number').fill('01712345678');
          await page.getByRole('radio', { name: /Pick it up/ }).click();
          await page.getByRole('button', { name: 'Order for ৳450' }).click();
          await heading('Thank you, Nadia');
          // Filters are in the address, and the ready-made page has none in it.
          await page.goto(new URL('shop/teas/?kind=Green', start).href);
          await page.getByText('3 teas').waitFor();
          assert.deepEqual(page.errors, []);
        });
      }

      test('without a script the page can be read, and the footer shows the name', async () => {
        const page = await open('/', { javaScriptEnabled: false });
        assert.ok(await page.locator('header').isVisible());
        assert.ok(await page.locator('h1').isVisible());
        assert.ok(await page.locator('footer.foot').isVisible());
        assert.ok(await page.locator('.rain .dry svg').isVisible());
        if (name === 'docs') assert.ok(await page.locator('.mac-dock-wrap').isHidden());
      });

      // The home page of the docs is a showpiece: a dock with windows, a cat and mice. Every other page stays small.
      for (const [path, limit] of name === 'docs' ? [['/', 95], ['/start/', 15.2]] : [['/', 15.2]])
        test(`${path} loads at most ${limit} kB of script, live examples aside`, async () => {
          const page = await open(path);
          await page.waitForTimeout(800);
          const soft = page.scripts.filter(({ url }) => new URL(url, 'http://x').pathname.endsWith('/assets/soft.js'));
          const base = page.scripts.filter(({ url }) => !new URL(url, 'http://x').pathname.endsWith('/assets/soft.js'));
          const size = base.reduce((sum, { body }) => sum + gzipSync(body).length, 0);
          assert.ok(size > 0 && size <= limit * 1000, `base ${size} bytes`);
          for (const { body } of soft) {
            const softSize = gzipSync(body).length;
            assert.ok(softSize > 0 && softSize <= 8_800, `soft.js ${softSize} bytes`);
          }
        });
    });
