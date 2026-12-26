// Tries the playground in the built site: `npm run build`, then `npm test`. BROWSER=webkit tries one browser only.
import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { after, before, describe, test } from 'node:test';
import * as playwright from 'playwright';

const dist = join(import.meta.dirname, '../../dist');
const axe = readFileSync(join(import.meta.dirname, '../../node_modules/axe-core/axe.min.js'), 'utf8');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const server = createServer((request, response) => {
  const path = decodeURIComponent(request.url.split('?')[0]).replace(/\/$/, '/index.html');
  try {
    response.setHeader('content-type', TYPES[extname(path)] ?? 'text/plain');
    response.end(readFileSync(join(dist, path)));
  } catch {
    response.writeHead(404).end();
  }
});
let site;
before(async () => {
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  site = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

const linkTo = async (page, code) => {
  await page.getByRole('textbox', { name: 'Code' }).fill(code);
  await page.getByRole('button', { name: 'Copy link' }).click();
  await page.waitForURL(/#code=/);
  return page.url();
};
const violations = (page) =>
  page.evaluate(`${axe}; axe.run({ exclude: ['iframe'] }).then(({ violations }) => violations.map(({ id, nodes }) => id + ' ' + nodes[0].html))`);

for (const name of process.env.BROWSER?.split(',') ?? ['chromium', 'firefox', 'webkit'])
  describe(name, () => {
    let browser;
    before(async () => {
      browser = await playwright[name].launch();
    });
    after(() => browser.close());

    /** A page of a new visitor. */
    async function open(path = '/playground/', { width = 1280, before, ...options } = {}) {
      const context = await browser.newContext({ viewport: { width, height: 800 }, colorScheme: 'light', ...options });
      if (before) await context.addInitScript(before);
      const page = await context.newPage();
      page.setDefaultTimeout(8000);
      await page.goto(path.startsWith('http') ? path : site + path);
      return Object.assign(page, {
        code: page.getByRole('textbox', { name: 'Code' }),
        status: page.locator('#playground-status'),
        result: page.frameLocator('iframe[title="Result"]:not(.opacity-0)'),
      });
    }

    test('runs the code as it is typed, and keeps the last result when there is a mistake', async () => {
      const page = await open();
      await page.result.getByRole('button', { name: 'Pour a cup' }).click();
      await page.result.getByText('1', { exact: true }).waitFor();
      await page.code.fill("export default () => <h1 class=\"text-6xl\">Tea</h1>;");
      await page.result.getByRole('heading', { name: 'Tea' }).waitFor();
      assert.equal(await page.result.getByRole('heading').evaluate((el) => getComputedStyle(el).fontSize), '60px');

      await page.code.fill('export default () => (\n  <h1>\n);');
      await page.getByRole('button', { name: /^Line \d/ }).click();
      assert.equal(await page.code.evaluate((el) => el === document.activeElement), true);
      await page.result.getByRole('heading', { name: 'Tea' }).waitFor();
      assert.deepEqual(await violations(page), []);
    });

    test('says what is wrong with an import, with a run, and with what is exported', async () => {
      const page = await open();
      for (const [code, said] of [
        ["import x from 'lodash';\nexport default () => x;", /"lodash" is not here/],
        ["import { Nope } from '@brishstack/ui/nope';\nexport default Nope;", /"@brishstack\/ui\/nope" has no such part/],
        ["export default () => { throw new Error('No tea left'); };", /No tea left/],
        ["export default () => <button onClick={() => { throw new Error('Spilt'); }}>Pour</button>;", null],
        ["export default () => { throw new Error(); };", /^Error$/],
        ["export default () => { throw ''; };", /without a message/],
        ['export const tea = 1;', /Export what to show/],
      ]) {
        await page.code.fill(code);
        if (said) await page.status.getByText(said).waitFor();
        else {
          await page.result.getByRole('button', { name: 'Pour', exact: true }).click();
          await page.status.getByText('Spilt').waitFor();
        }
      }
    });

    test('does not take a text or a comment for an import', async () => {
      const page = await open();
      await page.code.fill("export default () => {\n  const note = `Greetings\n  from 'Dhaka'`;\n  return ( // taken from 'a book'\n    <h1>{note}</h1>\n  );\n};");
      await page.result.getByRole('heading', { name: 'Dhaka' }).waitFor();
    });

    test('keeps the code away from the site', async () => {
      const page = await open();
      await page.evaluate(() => {
        document.cookie = 'site=secret';
      });
      const tries = ['localStorage.length', 'parent.document.title', 'top.location.href'];
      const shown = tries.map((each) => `<li>{(() => { try { return 'open' + ${each}; } catch { return 'locked'; } })()}</li>`);
      // WebKit does not fail here, but it has none.
      const cookie = "<li>{(() => { try { document.cookie = 'code=1'; return document.cookie; } catch { return ''; } })() || 'locked'}</li>";
      await page.code.fill(`export default () => <ul>${shown.join('')}${cookie}</ul>;`);
      await page.result.getByRole('listitem').first().waitFor();
      assert.deepEqual(await page.result.getByRole('listitem').allInnerTexts(), Array(4).fill('locked'));
      assert.equal(await page.evaluate(() => document.cookie), 'site=secret');
    });

    test('does not run the code of a link before it is asked to', async () => {
      const mine = await open();
      const code = "export default () => <p>চা & </script> 'tea'</p>;".replace('</script>', "{'</script>'}");
      const link = await linkTo(mine, code);
      // It was made here: it runs.
      await mine.reload();
      await mine.result.getByText('চা').waitFor();

      const page = await open(link);
      await page.status.getByText('has not run yet').waitFor();
      assert.equal(await page.code.inputValue(), code);
      await page.code.press('End');
      await page.code.press('Space');
      await page.waitForTimeout(600);
      assert.equal(await page.locator('iframe').count(), 0);
      assert.deepEqual(await violations(page), []);
      // It is kept with the change, but still nobody has asked for it.
      await page.reload();
      await page.status.getByText('has not run yet').waitFor();
      assert.equal((await page.code.inputValue()).trim(), code);
      await page.getByRole('button', { name: 'Copy link' }).click();
      await page.waitForURL(/#code=/);
      await page.reload();
      await page.status.getByText('has not run yet').waitFor();
      assert.equal(await page.locator('iframe').count(), 0);
      await page.getByRole('button', { name: 'Run' }).click();
      await page.result.getByText("চা & </script> 'tea'").waitFor();

      const broken = await open('/playground/#code=nothing');
      await broken.getByText('This link has no code in it').waitFor();
      await broken.result.getByRole('button', { name: 'Pour a cup' }).waitFor();
    });

    test('does not trust a link that is put into the tab of a guide', async () => {
      const link = await linkTo(await open(), 'export default () => <h1>Stranger</h1>;');
      const page = await open('/ui/button/');
      await page.getByRole('link', { name: 'Open in playground' }).first().click();
      await page.result.getByRole('button', { name: 'Save changes' }).waitFor();
      await page.evaluate((hash) => {
        location.hash = hash;
      }, new URL(link).hash);
      const run = page.getByRole('button', { name: 'Run', exact: true });
      await run.waitFor();
      assert.match(await page.code.inputValue(), /Stranger/);
      await page.reload();
      await run.click();
      await page.result.getByRole('heading', { name: 'Stranger' }).waitFor();
      assert.equal(await page.evaluate(() => document.activeElement !== document.body), true);
    });

    test('keeps own code when an example or a link is looked at', async () => {
      const own = 'export default () => <h1>Mine</h1>;';
      const page = await open();
      await page.code.fill(own);
      await page.result.getByRole('heading', { name: 'Mine' }).waitFor();
      await page.getByRole('combobox', { name: 'Example' }).click();
      await page.getByRole('option', { name: 'To-do list' }).click();
      await page.result.getByText('Warm the pot').waitFor();
      await page.getByRole('button', { name: 'Copy link' }).click();
      await page.waitForURL(/#code=/);
      await page.getByRole('combobox', { name: 'Example' }).click();
      await page.getByRole('option', { name: 'Your own code' }).click();
      await page.result.getByRole('heading', { name: 'Mine' }).waitFor();
      assert.equal(await page.code.inputValue(), own);
    });

    test('skips to the playground without loading it again', async () => {
      const page = await open();
      await page.result.getByRole('button', { name: 'Pour a cup' }).click();
      await page.evaluate(() => document.querySelector('.press-skip').click());
      await page.waitForTimeout(500);
      await page.result.getByText('1', { exact: true }).waitFor({ timeout: 1000 });
    });

    test('opens an example of a guide, and runs it at once', async () => {
      for (const [guide, words] of [['/ui/button/', 'Open in playground'], ['/bn/ui/button/', 'প্লেগ্রাউন্ডে খুলুন']]) {
        const page = await open(guide);
        await page.getByRole('link', { name: words }).first().click();
        await page.result.getByRole('button', { name: 'Save changes' }).waitFor();
        assert.equal(new URL(page.url()).pathname, guide.replace('ui/button', 'playground'));
      }
    });

    test('keeps the last code, and does not run what did not come to an end', async () => {
      const page = await open();
      await page.code.fill('export default () => <h1>Kept</h1>;');
      await page.result.getByRole('heading', { name: 'Kept' }).waitFor();
      await page.reload();
      await page.result.getByRole('heading', { name: 'Kept' }).waitFor();
      // As a page leaves it that was closed while it was frozen.
      await page.context().addInitScript(() => top === self && localStorage.setItem('playground-runs', '1'));
      await page.reload();
      await page.getByText('did not come to an end the last time').waitFor();
      assert.equal(await page.locator('iframe').count(), 0);
      await page.getByRole('button', { name: 'Run' }).click();
      await page.result.getByRole('heading', { name: 'Kept' }).waitFor();
    });

    test('works in a browser that keeps nothing', async () => {
      const page = await open('/playground/', {
        before: () => Object.defineProperty(window, 'localStorage', { get() { throw new Error('No'); } }),
      });
      await page.code.fill('export default () => <h1>Tea</h1>;');
      await page.result.getByRole('heading', { name: 'Tea' }).waitFor();
    });

    test('follows the theme of the site, and the examples can be started over', async () => {
      const page = await open('/playground/', { colorScheme: 'dark' });
      const theme = () => page.result.locator('html').getAttribute('class');
      await page.result.getByRole('button', { name: 'Pour a cup' }).waitFor();
      assert.equal(await theme(), 'dark');
      assert.deepEqual(await violations(page), []);
      await page.getByRole('button', { name: /^Theme/ }).click();
      await page.waitForTimeout(300);
      assert.equal(await theme(), 'light');

      const first = await page.code.inputValue();
      await page.code.fill('export default () => <h1>Tea</h1>;');
      await page.getByRole('button', { name: 'Start over' }).click();
      assert.equal(await page.code.inputValue(), first);
      await page.getByRole('combobox', { name: 'Example' }).click();
      await page.getByRole('option', { name: 'To-do list' }).click();
      await page.result.getByText('Warm the pot').waitFor();
      // The classes of the code win over those of the frame.
      assert.equal(await page.result.locator('#app > *').evaluate((el) => el.offsetWidth), 384);
    });

    test('works with the keyboard: Tab indents, and Esc then Tab leaves', async () => {
      const page = await open();
      await page.code.fill('');
      await page.code.pressSequentially('if (tea) {');
      await page.code.press('Enter');
      const entered = await page.code.inputValue();
      await page.code.press('Tab');
      assert.equal(await page.code.inputValue(), `${entered}  `);
      assert.match(await page.code.evaluate((el) => el.getAttribute('aria-describedby').split(' ').map((id) => document.getElementById(id).textContent).join(' ')), /Esc, then Tab/);
      await page.code.press('Escape');
      await page.code.press('Tab');
      assert.equal(await page.code.evaluate((el) => el === document.activeElement), false);
    });

    test('shows the code or the result on a phone, and fits', async () => {
      for (const width of [320, 390]) {
        const page = await open('/playground/', { width });
        assert.equal(await page.code.isVisible(), true);
        await page.getByRole('radio', { name: 'Result' }).click();
        await page.result.getByRole('button', { name: 'Pour a cup' }).click();
        assert.equal(await page.code.isVisible(), false);
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
        assert.deepEqual(await violations(page), []);
      }
    });
  });

if (!process.env.BROWSER || process.env.EXAMPLES)
  test('every example of the guides that leads to the playground works there', async () => {
    const links = new Set(
      globSync('**/*.html', { cwd: dist }).flatMap((file) =>
        [...readFileSync(join(dist, file), 'utf8').matchAll(/(?:\/bn)?\/playground\/#code=[\w-]+/g)].map(([link]) => link.replace('/bn/', '/')),
      ),
    );
    assert.ok(links.size > 100, `${links.size} examples`);
    const browser = await playwright.chromium.launch();
    const wrong = [];
    const queue = [...links];
    const lane = async () => {
      const page = await browser.newPage();
      for (let link = queue.pop(); link; link = queue.pop()) {
        await page.goto('about:blank');
        await page.goto(site + link, { referer: `${site}/` });
        await page.locator('iframe:not(.opacity-0), .text-danger-text').first().waitFor();
        // An error may come after the first result.
        await page.waitForTimeout(150);
        const said = await page.locator('#playground-status').innerText();
        const parts = await page.frameLocator('iframe:not(.opacity-0)').locator('#app').evaluate((el) => el.childNodes.length);
        if (said !== 'Runs as you type' || !parts) wrong.push(`${said}: ${(await page.getByRole('textbox', { name: 'Code' }).inputValue()).slice(0, 300)}`);
      }
    };
    await Promise.all([lane(), lane(), lane()]);
    await browser.close();
    assert.deepEqual(wrong, []);
  });
