// Tries the built shop on its server: `npm run build`, then `node --test test/shop.test.mjs`. BROWSER=webkit tries one.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { after, before, describe, test } from 'node:test';
import { gzipSync } from 'node:zlib';
import * as playwright from 'playwright';

const root = join(import.meta.dirname, '..');
const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
let server;
let home;
before(async () => {
  server = spawn(process.execPath, ['server.js'], { cwd: root, env: { ...process.env, PORT: '0' } });
  home = await new Promise((done) => server.stdout.on('data', (text) => done(/http:\S+/.exec(text)[0])));
});
after(() => server.kill());

describe('the server', () => {
  const get = (path, options) => fetch(home + path, options);
  const person = { name: 'Nadia', phone: '01712345678', way: 'home', town: 'Dhaka', address: '1 Road' };
  const post = (body) => get('/api/orders', { method: 'POST', body: typeof body === 'string' ? body : JSON.stringify(body) });

  test('sends whole pages, with their title, words and data', async () => {
    const text = await (await get('/teas/assam')).text();
    assert.match(text, /<title>Assam tea, Leaf &amp; Co<\/title>/);
    assert.match(text, /name="description" content="Strong and malty/);
    assert.match(text, /<h1[^>]*>Assam<\/h1>/);
    const [, id] = /<label[^>]* for="([^"]+)"[^>]*>Packs/.exec(text);
    assert.ok(text.includes(`type="text" id="${id}"`), 'the label has no field');
    assert.ok(gzipSync(text).length < 8000, `${gzipSync(text).length} bytes`);
  });
  test('sends little: scripts and styles compressed, and kept by the browser', async () => {
    const [script] = /\/assets\/[\w-]+\.js/.exec(await (await get('/')).text());
    const { headers } = await get(script);
    assert.equal(headers.get('content-encoding'), 'gzip');
    assert.match(headers.get('cache-control'), /immutable/);
    const plain = await get(script, { headers: { 'accept-encoding': 'identity' } });
    assert.equal(plain.headers.get('content-encoding'), null);
    assert.ok(gzipSync(await plain.text()).length < 75_000);
  });
  test('says what is not there, and stays up whatever is asked', async () => {
    for (const path of ['/nope', '/teas/coffee', '/teas/%E0%A4%A', '/assets/..%2f..%2fserver.js', '/assets/none.js']) assert.ok([400, 404].includes((await get(path)).status), path);
    assert.equal((await get('/api/orders')).status, 405);
    assert.equal((await get('/teas?kind=%3Cscript%3E&words=%3Cscript%3Ealert(1)%3C/script%3E')).status, 200);
    assert.doesNotMatch(await (await get('/teas?words=%3Cscript%3Ealert(1)%3C/script%3E')).text(), /<script>alert/);
    assert.equal((await get('/')).status, 200);
  });
  test('checks an order itself, and works out the price itself', async () => {
    const lines = [{ id: 'assam', grams: 100, packs: 2, price: 1 }];
    const good = await (await post({ person, lines })).json();
    assert.equal(good.placed.total, 980);
    for (const bad of [
      { person, lines: [] },
      { person, lines: [{ id: 'silver-needle', grams: 100, packs: 1 }] },
      { person, lines: [{ id: 'assam', grams: 100, packs: -3 }] },
      { person, lines: [{ id: 'assam', grams: 7, packs: 1 }] },
      { person: { ...person, phone: '12' }, lines },
      { person: { name: 5 }, lines: 'x' },
      {},
      null,
    ])
      assert.equal((await post(bad)).status, 422, JSON.stringify(bad));
    assert.equal((await post('{')).status, 400);
    assert.equal((await post(`"${'x'.repeat(30_000)}"`)).status, 413);
  });
});

for (const name of process.env.BROWSER ? [process.env.BROWSER] : ['chromium', 'firefox', 'webkit']) {
  describe(`the shop in ${name}`, () => {
    let browser;
    before(async () => {
      browser = await playwright[name].launch();
    });
    after(() => browser.close());

    /** Opens a page of the shop. A mistake in the console fails the test. */
    const on = (title, path, work, { first, may, ...options } = {}) =>
      test(title, async () => {
        const context = await browser.newContext({ viewport: { width: 1200, height: 800 }, reducedMotion: 'reduce', ...options });
        context.setDefaultTimeout(8000);
        const page = await context.newPage();
        const wrong = [];
        // Firefox remarks on pages that are left quickly, in words of its own.
        page.on('console', (message) => ['error', 'warning'].includes(message.type()) && !/^\[JavaScript Warning/.test(message.text()) && !may?.test(message.text()) && wrong.push(message.text()));
        page.on('pageerror', (error) => wrong.push(error.message));
        await first?.(page);
        await page.goto(home + path, first ? { waitUntil: 'commit' } : {});
        await work(page);
        assert.deepEqual(wrong, []);
        await context.close();
      });
    const shows = (locator) => locator.first().waitFor();
    const becomes = async (read, wanted) => {
      let seen;
      for (const end = Date.now() + 6000; Date.now() < end; await new Promise((done) => setTimeout(done, 50))) {
        seen = await read();
        if (JSON.stringify(seen) === JSON.stringify(wanted)) return;
      }
      assert.deepEqual(seen, wanted);
    };
    const heading = (page, text) => shows(page.getByRole('heading', { level: 1, name: text }));
    /** Puts teas into the basket as an earlier visit did. */
    const filled = (lines) => async (page) =>
      page.addInitScript((lines) => localStorage.getItem('leaf-basket') ?? localStorage.setItem('leaf-basket', JSON.stringify({ v: 0, data: { lines } })), lines);
    const assam = { id: 'assam', grams: 100, packs: 2 };

    on('without a script: read, go through the kinds, and search', '/teas', async (page) => {
      await page.getByRole('link', { name: 'Green', exact: true }).click();
      await shows(page.getByText('3 teas'));
      await page.getByRole('searchbox').fill('sea');
      await page.keyboard.press('Enter');
      await shows(page.getByText('1 tea', { exact: true }));
      assert.equal(new URL(page.url()).search, '?kind=Green&words=sea');
      await page.getByRole('link', { name: 'Sencha' }).click();
      await heading(page, 'Sencha');
    }, { javaScriptEnabled: false });

    /** Lets the script come only when `go` is called. */
    const late = () => {
      let go;
      const wait = new Promise((done) => {
        go = done;
      });
      return { go: () => go(), first: (page) => page.route('**/*.js', async (route) => (await wait, route.continue())) };
    };
    const search = late();
    on('what is typed and chosen before the script comes counts', '/teas', async (page) => {
      const field = page.getByRole('searchbox');
      await field.fill('malty');
      await field.evaluate((element) => {
        element.old = true;
      });
      search.go();
      await shows(page.getByText('1 tea', { exact: true }));
      assert.equal(await field.inputValue(), 'malty');
      assert.ok(await field.evaluate((element) => element.old), 'the field was drawn anew');
    }, search);
    const product = late();
    on('the page of a tea is taken over, not drawn anew', '/teas/assam', async (page) => {
      await heading(page, 'Assam');
      await page.evaluate(() => {
        for (const element of document.querySelectorAll('#app *')) element.old = true;
        window.moved = 0;
        if (PerformanceObserver.supportedEntryTypes.includes('layout-shift'))
          new PerformanceObserver((list) => list.getEntries().forEach(({ value }) => (window.moved += value))).observe({ type: 'layout-shift', buffered: true });
      });
      product.go();
      // A click before the script has run does nothing.
      await becomes(async () => {
        await page.getByRole('radio', { name: /^50 g/ }).click();
        return (await page.getByRole('button', { name: 'Add for ৳225' }).count()) > 0;
      }, true);
      assert.deepEqual(await page.evaluate(() => [...document.querySelectorAll('main *')].filter((element) => !element.old && !element.closest('[role=radio]')).map((element) => element.outerHTML.slice(0, 80))), []);
      assert.ok((await page.evaluate(() => window.moved)) < 0.02);
    }, product);

    on('from the first page to a sent order', '/', async (page) => {
      await page.getByRole('link', { name: 'See all teas' }).click();
      await heading(page, 'All teas');
      await page.getByRole('link', { name: 'Darjeeling' }).click();
      await heading(page, 'Darjeeling');
      await page.getByRole('radio', { name: /^250 g/ }).click();
      await page.getByRole('button', { name: 'Increase' }).click();
      await page.getByRole('button', { name: 'Add for ৳3,900' }).click();
      await page.getByRole('button', { name: 'See it' }).click();
      await heading(page, 'Your basket');
      await shows(page.getByText('Free', { exact: true }));
      await page.getByRole('link', { name: 'Check out' }).click();
      await heading(page, 'Checkout');

      await page.getByRole('button', { name: /^Order for/ }).click();
      await becomes(() => page.evaluate(() => document.activeElement.id), 'order-name');
      await page.keyboard.type('Nadia');
      await page.getByLabel('Mobile number').fill('01712 345678');
      await page.getByRole('button', { name: /^Order for/ }).click();
      await becomes(() => page.evaluate(() => document.activeElement.id), 'order-town');
      await page.keyboard.press('Enter');
      await page.getByRole('option', { name: 'Sylhet' }).click();
      await page.getByLabel('Address').fill('1 Garden Road');
      await page.getByRole('button', { name: 'Order for ৳3,900' }).click();
      await heading(page, 'Thank you, Nadia');
      await shows(page.getByText(/Order L-\w+, ৳3,900\./));
      // The basket is empty, and Back does not send it twice.
      assert.equal(await page.getByText('packs in it').count(), 0);
      await page.goBack();
      await heading(page, 'Your basket');
      await shows(page.getByText('Nothing in it yet'));
    });

    on('the basket: change, take out, Undo, and it is still there tomorrow', '/basket', async (page) => {
      const total = () => page.locator('dd').last().innerText();
      await becomes(total, '৳1,540');
      await page.getByRole('spinbutton', { name: 'Packs of Assam, 100 g' }).press('ArrowUp');
      await becomes(total, '৳1,990');
      await page.getByRole('button', { name: 'Take out Assam, 100 g' }).click();
      await becomes(total, '৳640');
      assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Your basket');
      await page.getByRole('button', { name: 'Undo' }).click();
      await becomes(total, '৳1,990');
      assert.match(await page.locator('main li').first().innerText(), /Assam/);
      await page.reload();
      await becomes(total, '৳1,990');
    }, { first: filled([assam, { id: 'jasmine', grams: 100, packs: 1 }]) });

    on('an old basket with a tea that is gone, or with nonsense, still opens', '/basket', async (page) => {
      await shows(page.getByRole('link', { name: 'Assam' }));
      assert.equal(await page.locator('main li').count(), 1);
    }, { first: filled([assam, { id: 'silver-needle', grams: 100, packs: 1 }, { id: 'x' }, null, 7]) });

    on('when the order does not arrive, nothing is lost', '/checkout', async (page) => {
      await page.getByLabel('Name').fill('Nadia');
      await page.getByLabel('Mobile number').fill('01712345678');
      await page.getByRole('radio', { name: /Pick it up/ }).click();
      await page.route('**/api/orders', (route) => route.abort());
      await page.getByRole('button', { name: 'Order for ৳900' }).click();
      await shows(page.getByText(/did not reach us/));
      assert.equal(await page.getByLabel('Name').inputValue(), 'Nadia');
      await page.unroute('**/api/orders');
      await page.getByRole('button', { name: 'Order for ৳900' }).click();
      await heading(page, 'Thank you, Nadia');
    }, { first: filled([assam]), may: /Failed to load resource|access control|NetworkError|Fetch API/ });

    for (const [kind, viewport] of [['a computer', { width: 1200, height: 800 }], ['a phone', { width: 320, height: 640 }]]) {
      on(`every page fits ${kind} and passes axe, light and dark`, '/', async (page) => {
        for (const colorScheme of ['light', 'dark']) {
          await page.emulateMedia({ colorScheme });
          for (const path of ['/', '/teas', '/teas?words=zzz', '/teas/assam', '/teas/silver-needle', '/basket', '/checkout', '/thanks', '/nowhere']) {
            await page.goto(home + path);
            await becomes(() => page.getByRole('status', { name: 'Loading' }).count(), 0);
            if (path === '/checkout') await page.getByRole('button', { name: /^Order for/ }).click();
            await page.evaluate(axe);
            await page.evaluate(() => Promise.all(document.getAnimations().map(({ finished }) => finished.catch(() => {}))));
            const found = await page.evaluate(async () => (await window.axe.run()).violations.map(({ id, nodes }) => `${id}: ${nodes[0].html}`));
            assert.deepEqual(found, [], `${path} ${colorScheme}`);
            assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${path} is too wide`);
          }
        }
      }, { viewport, first: filled([assam, { id: 'white-peony', grams: 250, packs: 20 }]), may: /404/ });
    }
  });
}
