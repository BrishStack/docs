// Tries the built app: `npx vite build`, then `node --test test/dashboard.test.mjs`. BROWSER=webkit tries one browser only.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { after, before, describe, test } from 'node:test';
import * as playwright from 'playwright';
import { preview } from 'vite';

const root = join(import.meta.dirname, '..');
const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
let server;
let home;
before(async () => {
  server = await preview({ root, preview: { port: 0, host: '127.0.0.1' }, logLevel: 'error' });
  home = `http://127.0.0.1:${server.httpServer.address().port}/`;
});
after(() => server.close());

for (const name of process.env.BROWSER ? [process.env.BROWSER] : ['chromium', 'firefox', 'webkit']) {
  describe(`the dashboard in ${name}`, () => {
    let browser;
    before(async () => {
      browser = await playwright[name].launch();
    });
    after(() => browser.close());

    /** Opens a page of the app. A mistake in the console fails the test. */
    const on = (title, path, work, options = {}) =>
      test(title, async () => {
        const context = await browser.newContext({ viewport: { width: 1200, height: 800 }, reducedMotion: 'reduce', ...options });
        context.setDefaultTimeout(8000);
        const page = await context.newPage();
        const wrong = [];
        page.on('console', (message) => ['error', 'warning'].includes(message.type()) && wrong.push(message.text()));
        page.on('pageerror', (error) => wrong.push(error.message));
        await options.first?.(page);
        await page.goto(`${home}#${path}`);
        await page.getByRole('heading', { level: 1 }).waitFor();
        await work(page);
        assert.deepEqual(wrong, []);
        await context.close();
      });
    const shows = (locator) => locator.first().waitFor();
    /** Waits until `read` gives `wanted`. */
    const becomes = async (read, wanted) => {
      let seen;
      for (const end = Date.now() + 6000; Date.now() < end; await new Promise((done) => setTimeout(done, 50))) {
        seen = await read();
        if (JSON.stringify(seen) === JSON.stringify(wanted)) return;
      }
      assert.deepEqual(seen, wanted);
    };
    const pages = (page) => page.getByRole('navigation', { name: 'Office' });
    const focused = (page) => page.evaluate(() => document.activeElement?.textContent || document.activeElement?.ariaLabel);

    on('the menu opens every page, and says where you are', '/', async (page) => {
      for (const title of ['Orders', 'Customers', 'Stock', 'Settings', 'Overview']) {
        await pages(page).getByRole('link', { name: title }).click();
        await shows(page.getByRole('heading', { level: 1, name: title }));
        assert.equal(await page.title(), `${title}, Leaf & Co`);
        assert.match(await pages(page).locator('[aria-current=page]').innerText(), new RegExp(title));
        assert.equal(await focused(page), title);
      }
    });

    on('new orders come in by themselves', '/', async (page) => {
      await shows(page.getByText('Open orders'));
      const newest = () => page.getByRole('list', { name: 'Newest orders' }).getByRole('listitem').count();
      const badge = () => pages(page).getByRole('link', { name: 'Orders' }).innerText();
      assert.match(await badge(), /12/);
      await page.clock.runFor(20_500);
      await becomes(async () => /13/.test(await badge()), true);
      assert.equal(await newest(), 5);
      await pages(page).getByRole('link', { name: 'Orders' }).click();
      await page.clock.runFor(1000);
      await shows(page.getByRole('table', { name: 'Orders' }));
      await page.clock.runFor(20_500);
      await page.getByRole('button', { name: 'Show 1 new order' }).click();
      await page.clock.runFor(1000);
      await becomes(() => page.getByRole('button', { name: /new order/ }).count(), 0);
    }, { first: (page) => page.clock.install() });

    on('the chart has the same numbers as a table', '/', async (page) => {
      await page.getByRole('radio', { name: '30 days' }).click();
      await page.getByText('The numbers').click();
      assert.equal(await page.getByRole('table', { name: 'Sales for each day' }).getByRole('row').count(), 31);
    });

    on('a filter is in the address, and typing goes on while the list loads', '/orders', async (page) => {
      const field = page.getByRole('searchbox', { name: 'Search orders' });
      await field.pressSequentially('nadia', { delay: 90 });
      await becomes(() => page.evaluate(() => location.hash), '#/orders?words=nadia');
      assert.equal(await field.inputValue(), 'nadia');
      assert.ok(await field.evaluate((element) => element === document.activeElement));
      await becomes(async () => (await page.locator('tbody tr').allInnerTexts()).every((row) => /nadia/i.test(row)), true);

      await field.fill('');
      await page.getByRole('combobox', { name: 'State' }).click();
      await page.getByRole('option', { name: 'Late' }).click();
      await shows(page.getByText('3 orders', { exact: true }));
      await page.reload();
      await shows(page.getByText('3 orders', { exact: true }));
      assert.match(await page.getByRole('combobox', { name: 'State' }).innerText(), /Late/);
    });

    on('a state chosen while the words still load counts together with them', '/orders', async (page) => {
      await page.getByRole('combobox', { name: 'State' }).click();
      await page.evaluate(() => {
        const field = document.querySelector('input[type=search]');
        field.value = 'a';
        field.dispatchEvent(new InputEvent('input', { bubbles: true }));
        [...document.querySelectorAll('[role=option]')].find((option) => option.textContent.trim() === 'Sent').click();
      });
      await becomes(() => page.evaluate(() => location.hash), '#/orders?words=a&state=Sent');
    });

    on('sorts, turns pages, and Back undoes both', '/orders', async (page) => {
      await page.getByRole('button', { name: 'Total' }).click();
      await shows(page.locator('th[aria-sort=descending]'));
      await page.getByRole('button', { name: 'Page 2', exact: true }).click();
      await becomes(() => page.evaluate(() => location.hash), '#/orders?sort=most&page=2');
      await page.goBack();
      await page.goBack();
      await becomes(() => page.locator('th[aria-sort]').count(), 0);
    });

    on('nothing fits: one press shows all again', '/orders?words=zzz', async (page) => {
      await shows(page.getByText('No order fits'));
      await page.getByRole('link', { name: 'Show all orders' }).click();
      await shows(page.getByRole('table', { name: 'Orders' }));
      assert.equal(await page.getByRole('searchbox', { name: 'Search orders' }).inputValue(), '');
    });

    on('marks several orders as sent', '/orders?state=open', async (page) => {
      await shows(page.getByText('12 orders', { exact: true }));
      await page.getByRole('checkbox', { name: /^Choose order/ }).nth(0).click();
      await page.getByRole('checkbox', { name: /^Choose order/ }).nth(1).click();
      assert.equal(await page.getByRole('checkbox', { name: 'Choose all open orders' }).getAttribute('aria-checked'), 'mixed');
      await page.getByRole('button', { name: 'Mark as sent' }).click();
      await shows(page.getByText('2 orders marked as sent'));
      await shows(page.getByText('10 orders', { exact: true }));
      await becomes(async () => /10/.test(await pages(page).getByRole('link', { name: 'Orders' }).innerText()), true);
    });

    on('one order: sent, a note, and money back after a question', '/orders?state=New', async (page) => {
      await page.getByRole('table', { name: 'Orders' }).getByRole('link').first().click();
      await shows(page.getByRole('heading', { level: 1, name: /^Order \d+/ }));
      await page.getByRole('button', { name: 'Mark as sent' }).click();
      await becomes(() => page.getByRole('button', { name: 'Mark as sent' }).count(), 0);

      const note = page.getByRole('textbox', { name: 'Note' });
      await note.fill('Rings twice');
      await page.getByRole('link', { name: 'Orders', exact: true }).last().click();
      await shows(page.getByRole('alertdialog', { name: 'Leave without saving?' }));
      await page.getByRole('button', { name: 'Stay' }).click();
      assert.equal(await note.inputValue(), 'Rings twice');
      await page.getByRole('button', { name: 'Save the note' }).click();
      await shows(page.getByText('Saved', { exact: true }));

      await page.getByRole('button', { name: 'Refund' }).click();
      const question = page.getByRole('alertdialog');
      await question.getByRole('button', { name: 'Give it back' }).click();
      await question.waitFor({ state: 'hidden' });
      await becomes(() => page.getByRole('button', { name: 'Refund' }).count(), 0);
      assert.equal(await note.inputValue(), 'Rings twice');
      const place = await page.evaluate(() => document.activeElement?.tagName);
      assert.notEqual(place, 'BODY', 'the button of the dialog is gone, so the focus needs another place');
    });

    on('leaves with a note that is not saved, when told to', '/orders/900', async (page) => {
      await page.getByRole('textbox', { name: 'Note' }).fill('x');
      await pages(page).getByRole('link', { name: 'Stock' }).click();
      await page.getByRole('button', { name: 'Leave' }).click();
      await shows(page.getByRole('heading', { level: 1, name: 'Stock' }));
    });

    on('an order that is not there', '/orders/5', async (page) => {
      await shows(page.getByRole('heading', { name: 'There is nothing here' }));
      await page.getByRole('link', { name: 'To the overview' }).click();
      await shows(page.getByRole('heading', { name: 'Overview' }));
    });

    on('ten thousand customers: few on the page, found at once', '/customers', async (page) => {
      const list = page.getByRole('list', { name: 'Customers' });
      await shows(list);
      assert.ok((await list.getByRole('listitem').count()) < 40);
      const before = await list.innerText();
      const box = list.locator('..');
      await box.evaluate((element) => element.scrollTo(0, element.scrollHeight));
      await becomes(async () => (await list.innerText()) !== before, true);
      await page.getByRole('searchbox', { name: 'Search customers' }).fill('nadia rahman');
      await becomes(async () => (await list.innerText()).split('\n').filter((line) => line === 'Nadia Rahman').length > 1, true);
      assert.equal(await box.evaluate((element) => element.scrollTop), 0);
      await list.getByRole('link').first().click();
      await shows(page.getByRole('heading', { level: 1, name: 'Orders' }));
      assert.equal(await page.getByRole('searchbox', { name: 'Search orders' }).inputValue(), 'Nadia Rahman');
    });

    on('stock: several quick steps are one change, with Undo', '/stock', async (page) => {
      const field = page.getByRole('spinbutton', { name: 'Packs of Ceylon' });
      await field.focus();
      for (const _ of [1, 2, 3]) await page.keyboard.press('ArrowUp');
      assert.equal(await field.inputValue(), '12');
      await shows(page.getByText('Ceylon: 9 is now 12'));
      await page.getByRole('button', { name: 'Undo' }).click();
      await shows(page.getByText('Ceylon: 12 is now 9'));
      await becomes(() => field.inputValue(), '9');
    });

    on('when the server does not answer', '/settings', async (page) => {
      await page.getByRole('switch', { name: 'No answer comes' }).click();
      await page.getByRole('textbox', { name: 'Name' }).fill('Leaf');
      await page.getByRole('button', { name: 'Save' }).click();
      await shows(page.getByText('The shop is not saved'));
      assert.equal(await page.getByRole('textbox', { name: 'Name' }).inputValue(), 'Leaf');
      await pages(page).getByRole('link', { name: 'Stock' }).click();
      await page.getByRole('button', { name: 'Leave' }).click();
      await shows(page.getByRole('heading', { name: 'This did not load' }));
      await shows(pages(page));
    });

    on('a slow server: the old page stays, then something moves', '/settings', async (page) => {
      await page.getByRole('switch', { name: 'Every answer takes two seconds' }).click();
      await pages(page).getByRole('link', { name: 'Stock' }).click();
      await shows(page.getByRole('status', { name: 'Loading' }));
      await shows(page.getByRole('table', { name: 'Teas' }));
    });

    for (const colorScheme of ['light', 'dark'])
      on(`a colour and the dark look stay after a reload, on a ${colorScheme} device`, '/settings', async (page) => {
        const read = (what) => page.evaluate((what) => getComputedStyle(document.documentElement).getPropertyValue(what).trim(), what);
        /** Black, white and grey have no colour in them: `oklch(14% 0 0)` or `#fff`. */
        const coloured = async () => /^oklch\(\S+ 0?\.0*[1-9]/.test(await read('--color-primary'));
        assert.equal(await coloured(), false);
        await page.getByRole('radio', { name: 'Jade' }).click();
        await becomes(coloured, true);
        const asDevice = await read('--color-canvas');
        for (const mode of ['Light', 'Dark']) {
          await page.getByRole('radio', { name: mode }).click();
          await becomes(async () => (await read('--color-canvas')) === asDevice, mode.toLowerCase() === colorScheme);
          assert.equal(await coloured(), true, mode);
        }
        await page.reload();
        await page.getByRole('heading', { level: 1 }).waitFor();
        assert.equal(await coloured(), true);
        assert.equal(await page.evaluate(() => document.documentElement.className), 'dark');
        await page.getByRole('radio', { name: 'Black' }).click();
        await becomes(coloured, false);
      }, { colorScheme });

    on('only the keyboard: from the menu to a sent order', '/', async (page) => {
      const tabTo = async (role, label) => {
        const wanted = page.getByRole(role, { name: label }).first();
        await wanted.waitFor();
        for (let at = 0; at < 60; at++) {
          if (await wanted.evaluate((element) => element === document.activeElement)) return;
          // Safari only goes to links with Alt.
          await page.keyboard.press(name === 'webkit' ? 'Alt+Tab' : 'Tab');
        }
        assert.fail(`${label} cannot be reached with Tab`);
      };
      await tabTo('link', /^Orders/);
      await page.keyboard.press('Enter');
      await shows(page.getByRole('table', { name: 'Orders' }));
      await tabTo('checkbox', /^Choose order/);
      await page.keyboard.press('Space');
      await page.keyboard.press(name === 'webkit' ? 'Alt+Shift+Tab' : 'Shift+Tab');
      await page.keyboard.press(name === 'webkit' ? 'Alt+Shift+Tab' : 'Shift+Tab');
      await page.keyboard.press(name === 'webkit' ? 'Alt+Shift+Tab' : 'Shift+Tab');
      assert.equal(await focused(page), 'Mark as sent');
      await page.keyboard.press('Enter');
      await shows(page.getByText('1 order marked as sent'));
    });

    for (const [kind, viewport] of [['a computer', { width: 1200, height: 800 }], ['a phone', { width: 360, height: 740 }]]) {
      on(`every page fits ${kind} and passes axe, light and dark`, '/', async (page) => {
        for (const path of ['/', '/orders', '/orders/900', '/customers', '/stock', '/settings', '/nowhere']) {
          await page.goto(`${home}#${path}`);
          await page.waitForTimeout(500);
          await page.evaluate(axe);
          for (const mode of ['light', 'dark']) {
            await page.evaluate((mode) => {
              document.documentElement.className = mode;
            }, mode);
            // Colours change over a moment.
            await page.evaluate(() => Promise.all(document.getAnimations().map(({ finished }) => finished.catch(() => {}))));
            const found = await page.evaluate(async () => (await window.axe.run()).violations.map(({ id, nodes }) => `${id}: ${nodes[0].html}`));
            assert.deepEqual(found, [], `${path} ${mode}`);
          }
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${path} is too wide`);
        }
      }, { viewport });
    }

    on('on a phone the menu opens from a button, and closes at a choice', '/', async (page) => {
      await page.getByRole('button', { name: 'Menu' }).click();
      await page.getByRole('dialog').getByRole('link', { name: 'Stock' }).click();
      await shows(page.getByRole('heading', { level: 1, name: 'Stock' }));
      await becomes(() => page.getByRole('dialog').count(), 0);
      assert.ok(await page.getByRole('table', { name: 'Teas' }).evaluate((table) => table.scrollWidth <= table.parentElement.clientWidth));
    }, { viewport: { width: 360, height: 740 } });
  });
}
