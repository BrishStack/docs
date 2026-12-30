// Tries the built app: `npx vite build`, then `node --test test/admin.test.mjs`. BROWSER=webkit tries one browser only.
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
  describe(`the staff room in ${name}`, () => {
    let browser;
    before(async () => {
      browser = await playwright[name].launch();
    });
    after(() => browser.close());

    const heading = (page, text) => page.getByRole('heading', { level: 1, name: text, exact: true }).waitFor();
    const button = (page, name) => page.getByRole('button', { name, exact: true });
    const said = (page, text) => page.getByRole('region', { name: 'Messages' }).getByText(text).waitFor();
    const at = (page, path) => page.waitForURL((url) => url.hash === `#${path}`);
    const focused = (page) => page.evaluate(() => document.activeElement?.id || document.activeElement?.textContent);
    const enter = async (page, role) => {
      await button(page, role).click();
      await button(page, 'Next').click();
      await page.getByLabel('Digit 1').pressSequentially('2468');
    };

    /** Opens `path` as someone with `role`. A mistake in the console fails the test. */
    const on = (title, role, path, work, options = {}) =>
      test(title, async () => {
        const context = await browser.newContext({ viewport: { width: 1200, height: 800 }, reducedMotion: 'reduce', ...options });
        context.setDefaultTimeout(8000);
        const page = await context.newPage();
        const wrong = [];
        page.on('console', (message) => ['error', 'warning'].includes(message.type()) && wrong.push(message.text()));
        page.on('pageerror', (error) => wrong.push(error.message));
        await page.goto(`${home}#${path}`);
        await heading(page, 'Sign in');
        if (role) {
          await enter(page, role);
          await page.getByRole('navigation', { name: 'Pages' }).waitFor();
        }
        await work(page);
        assert.deepEqual(wrong, []);
        await context.close();
      });

    on('a wrong password and a wrong code say so, and lose nothing', undefined, '/', async (page) => {
      await page.getByLabel('Email').fill('mei@leaf.example');
      await page.getByLabel('Password').fill('coffee');
      await page.keyboard.press('Enter');
      await page.getByText('The address or the password is wrong.').waitFor();
      assert.equal(await page.getByLabel('Email').inputValue(), 'mei@leaf.example');
      await page.getByLabel('Password').fill('tea');
      await page.keyboard.press('Enter');
      await page.getByLabel('Digit 1').pressSequentially('1111');
      await page.getByText('That is not the code. Look again.').waitFor();
      assert.equal(await page.getByLabel('Digit 1').inputValue(), '');
      await page.keyboard.type('2468');
      await heading(page, 'Mei Tanaka');
    });

    on('signing in leads to the page they wanted, and Back does not sign them out', 'Owner', '/people/3', async (page) => {
      await heading(page, 'Mei Tanaka');
      await at(page, '/people/3');
      await page.getByRole('link', { name: 'Rights' }).click();
      await heading(page, 'Rights');
      await page.goBack();
      await heading(page, 'Mei Tanaka');
    });

    on('someone without the right sees neither the link nor the page', 'Packer', '/people', async (page) => {
      await heading(page, 'This page is not for you');
      assert.equal(await page.getByRole('link', { name: 'People', exact: true }).count(), 0);
      await page.getByRole('link', { name: 'My page' }).click();
      await heading(page, 'Mei Tanaka');
      // The shop decides about the work, and they about how to reach them.
      assert.ok(await page.getByLabel('Hours a week').isDisabled());
      await page.locator('#who-phone').fill('+880 1711 222333');
      await button(page, 'Save').click();
      await said(page, 'Saved');
    });

    on('someone who may only look gets no private things and nothing to press', 'Bookkeeper', '/people/1', async (page) => {
      await page.getByText('You can look, but not change anything here.').waitFor();
      assert.ok(await page.locator('#who-name').isDisabled());
      assert.equal(await page.locator('#who-street').count(), 0);
      assert.equal(await button(page, 'Save').count(), 0);
    });

    on('the list is filtered by the address, and Back brings the filter back', 'Owner', '/people', async (page) => {
      await page.getByText('12 people').waitFor();
      await page.getByLabel('Search by name or email').pressSequentially('an');
      await page.getByRole('combobox', { name: 'Role' }).click();
      await page.getByRole('option', { name: 'Packer' }).click();
      await at(page, '/people?words=an&role=packer');
      await page.getByRole('link', { name: 'Mei Tanaka' }).click();
      await heading(page, 'Mei Tanaka');
      await page.goBack();
      await at(page, '/people?words=an&role=packer');
      assert.equal(await page.getByLabel('Search by name or email').inputValue(), 'an');
    });

    on('the long form says what is missing, goes there, and invites', 'Owner', '/people/new', async (page) => {
      await heading(page, 'New person');
      await button(page, 'Invite').click();
      await page.getByText('Write their name.').waitFor();
      assert.equal(await focused(page), 'who-name');
      await page.locator('#who-name').fill('Yuki Sato');
      assert.equal(await page.getByText('Write their name.').count(), 0);
      await page.locator('#who-email').fill('mei@leaf.example');
      await page.locator('#who-phone').fill('+880 1700 123456');
      await button(page, 'Invite').click();
      await page.getByText('Choose their first day.').waitFor();
      await button(page, 'Choose a day').click();
      await page.getByRole('dialog').getByRole('button', { name: /\b15\b/ }).click();
      await page.getByRole('radio', { name: /Manager/ }).click();
      await button(page, 'Sat').click();
      await page.getByLabel('Good at').fill('matcha');
      await page.keyboard.press('Enter');
      await button(page, 'Remove matcha').waitFor();
      await button(page, 'Invite').click();
      // Only the server knows this one.
      await page.getByText('Someone here has this address already.').waitFor();
      assert.equal(await focused(page), 'who-email');
      await page.locator('#who-email').fill('yuki@leaf.example');
      await button(page, 'Invite').click();
      await said(page, 'Yuki Sato is invited');
      await at(page, '/people');
      await page.getByRole('link', { name: 'Yuki Sato' }).click();
      await heading(page, 'Yuki Sato');
      assert.ok(await page.getByRole('radio', { name: /Manager/ }).isChecked());
      assert.equal(await button(page, 'Sat').getAttribute('aria-pressed'), 'true');
    });

    on('leaving with something unsaved asks first, also by signing out', 'Owner', '/people/3', async (page) => {
      await page.locator('#who-town').fill('Khulna');
      await page.getByText('Not saved yet').waitFor();
      await page.getByRole('link', { name: 'Rights' }).click();
      await page.getByRole('alertdialog', { name: 'Leave without saving?' }).waitFor();
      await button(page, 'Stay').click();
      assert.equal(await page.locator('#who-town').inputValue(), 'Khulna');
      await button(page, 'Nadia Rahman').click();
      await page.getByRole('menuitem', { name: 'Sign out' }).click();
      await button(page, 'Stay').click();
      // Still signed in: saving works.
      await button(page, 'Save').click();
      await said(page, 'Saved');
      await button(page, 'Nadia Rahman').click();
      await page.getByRole('menuitem', { name: 'Sign out' }).click();
      await heading(page, 'Sign in');
      await page.goto(`${home}#/rights`);
      await heading(page, 'Sign in');
    });

    on('files go up, can be stopped, and those of another kind are refused', 'Owner', '/people/3', async (page) => {
      const papers = page.getByLabel('Choose papers, or drop them here');
      const pdf = (name) => ({ name, mimeType: 'application/pdf', buffer: Buffer.from('%PDF-') });
      await papers.setInputFiles([pdf('permit.pdf'), pdf('second.pdf')]);
      await page.getByRole('progressbar', { name: 'permit.pdf' }).waitFor();
      await page.getByText('A file is still on its way').waitFor();
      await button(page, 'Stop second.pdf').click();
      await button(page, 'Remove permit.pdf').waitFor();
      assert.equal(await page.getByText('second.pdf').count(), 0);
      await papers.setInputFiles({ name: 'song.mp3', mimeType: 'audio/mpeg', buffer: Buffer.from('la') });
      await said(page, 'song.mp3 is not a kind we take');
      const dot = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
      await page.getByLabel('Choose a picture').setInputFiles({ name: 'mei.png', mimeType: 'image/png', buffer: dot });
      await page.locator('form img').waitFor();
      await button(page, 'Save').click();
      await said(page, 'Saved');
      await page.locator('h1').locator('xpath=../..').locator('img').waitFor();
    });

    on('a role gets and loses rights, and what depends on them', 'Owner', '/rights', async (page) => {
      const box = (right) => page.getByRole('checkbox', { name: `${right}: Packer`, exact: true });
      await box('Invite and change people').click();
      assert.ok(await box('See people').isChecked());
      assert.ok(await box('People').isChecked());
      await box('See orders').click();
      assert.equal(await box('Send orders').isChecked(), false);
      assert.ok(await page.getByRole('checkbox', { name: 'See orders: Owner' }).isDisabled());
      await page.getByText('Saved', { exact: true }).waitFor();
      // It counts for the next one who signs in.
      await button(page, 'Nadia Rahman').click();
      await page.getByRole('menuitem', { name: 'Sign out' }).click();
      await enter(page, 'Packer');
      await heading(page, 'People');
    });

    on('without an answer from the server nothing is lost', 'Owner', '/rights', async (page) => {
      await page.evaluate(() => {
        window.leaf.offline = true;
      });
      const box = page.getByRole('checkbox', { name: 'Change the stock: Packer' });
      const other = page.getByRole('checkbox', { name: 'See people: Packer' });
      await box.click();
      await other.click();
      await page.getByText("The server does not answer").first().waitFor();
      await page.waitForFunction(() => document.querySelector('main [role=status]').textContent === '');
      assert.equal(await box.isChecked(), false);
      assert.equal(await other.isChecked(), false);
      await page.getByRole('link', { name: 'People' }).click();
      await button(page, 'Try again').waitFor();
      await page.evaluate(() => {
        window.leaf.offline = false;
      });
      await button(page, 'Try again').click();
      await page.getByText('12 people').waitFor();
    });

    on('a person is paused and removed, but not the last owner by a manager', 'Manager', '/people', async (page) => {
      const more = (name) => button(page, `More for ${name}`).click();
      await more('Mei Tanaka');
      await page.getByRole('menuitem', { name: 'Pause' }).click();
      await said(page, 'Mei Tanaka can no longer sign in');
      await more('Mei Tanaka');
      await page.getByRole('menuitem', { name: 'Remove' }).click();
      const ask = page.getByRole('alertdialog', { name: 'Remove Mei Tanaka?' });
      await ask.waitFor();
      assert.equal(await focused(page), 'Keep');
      await ask.getByRole('button', { name: 'Remove' }).click();
      await page.getByText('11 people').waitFor();
      await more('Nadia Rahman');
      await page.getByRole('menuitem', { name: 'Pause' }).click();
      await said(page, 'You are not allowed to do that.');
    });

    on('Arabic turns the page around, keeps what was typed, and stays for the next visit', 'Owner', '/people/3', async (page) => {
      await page.locator('#who-town').fill('Khulna');
      const side = () => page.evaluate(() => document.querySelector('h1').getBoundingClientRect().left > innerWidth / 2);
      assert.equal(await side(), false);
      await button(page, 'العربية').click();
      await page.getByText('لم يُحفظ بعد').waitFor();
      assert.equal(await page.locator('#who-town').inputValue(), 'Khulna');
      assert.equal(await side(), true);
      assert.equal(await page.locator('#who-hours').inputValue(), '٤٠');
      // Left goes on, as the eye does.
      const days = page.getByRole('group', { name: 'أيام العمل' }).getByRole('button');
      await days.first().focus();
      await page.keyboard.press('ArrowLeft');
      assert.equal(await focused(page), await days.nth(1).textContent());
      await page.reload().catch(() => {});
      await page.getByRole('heading', { level: 1, name: 'تسجيل الدخول' }).waitFor();
      assert.equal(await page.evaluate(() => document.documentElement.dir), 'rtl');
      // The title in the tab changes with the words.
      await button(page, 'English').click();
      await page.waitForFunction(() => document.title === 'Sign in, Leaf & Co');
    });

    for (const [look, options, arabic] of [
      ['wide and light, in English', {}, false],
      ['on a phone, dark, in Arabic', { viewport: { width: 360, height: 740 }, colorScheme: 'dark' }, true],
    ])
      on(
        `nothing is hard to read or without a name: ${look}`,
        'Owner',
        '/people',
        async (page) => {
          if (arabic) await button(page, 'العربية').click();
          await page.evaluate(axe);
          for (const path of ['/people', '/people/new', '/people/3', '/rights', '/me', '/nowhere']) {
            await page.evaluate((path) => {
              location.hash = path;
            }, path);
            await at(page, path);
            await page.waitForFunction(() => document.querySelector('main h1') && !document.querySelector('main [role=status]')?.textContent.includes('…'));
            await page.waitForTimeout(400);
            const found = await page.evaluate(async () => (await window.axe.run()).violations.map(({ id, nodes }) => `${id}: ${nodes[0].html}`));
            assert.deepEqual(found, [], path);
            assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${path} is too wide`);
          }
        },
        options,
      );
  });
}
