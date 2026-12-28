# Test your app

Three kinds of tests, from fast to slow. Write many of the first kind, some of the second, and a few of the third.

| Test | Asks | Takes |
| --- | --- | --- |
| a function | does it count and check correctly? | a few milliseconds |
| a component | does it show the right thing? | some more |
| the whole app | can a person do what they came for? | a second or more |

## Set it up

```sh
npm install --save-dev vitest happy-dom @playwright/test
npx playwright install chromium
```

```ts vite.config.ts
import brishstack from '@brishstack/compiler/vite';
import { brishstackCss } from '@brishstack/css/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [brishstackCss(), brishstack()],
  test: { environment: 'happy-dom', include: ['test/**/*.test.{ts,tsx}'] },
});
```

Vitest uses the settings of your app, so JSX works in tests as it does there. `happy-dom` is a page without a browser.

The examples test [the form of this guide](forms.md). There `check` is in `src/order.ts`, and the form in `src/order-form.tsx` as a component that gets `send` as a prop.

## A function

```ts test/order.test.ts
import { expect, test } from 'vitest';
import { check } from '../src/order.js';

test('an order needs a name and at least one bag', () => {
  expect(check({ name: 'Nadia', bags: 2 })).toEqual({});
  expect(check({ name: ' ', bags: 0 })).toEqual({
    name: 'Write the name of the customer.',
    bags: 'Take one bag or more.',
  });
});
```

The more of your app is in functions like this, the less you need the slow tests.

## A component

```tsx test/order-form.test.tsx
import { render } from '@brishstack/web';
import { afterEach, expect, test, vi } from 'vitest';
import { OrderForm } from '../src/order-form.js';

let remove = () => {};
afterEach(() => {
  remove();
  document.body.replaceChildren();
});

test('keeps what was typed when saving fails', async () => {
  const send = vi.fn().mockRejectedValue(new Error('offline'));
  remove = render(() => <OrderForm send={send} />, document.body);

  const name = document.querySelector<HTMLInputElement>('[name=name]')!;
  name.value = 'Nadia';
  document.querySelector('form')!.requestSubmit();

  await vi.waitFor(() => expect(document.body.textContent).toContain('try again'));
  expect(send).toHaveBeenCalledWith({ name: 'Nadia', bags: 1 });
  expect(name.value).toBe('Nadia');
});
```

- **`render` gives back a function that takes the component away.** Call it after each test, so that none disturbs the next.
- **A change is on the page at once.** You only wait for what your own code waits for, such as an answer.
- **Test what a person sees,** not which signal has which value. Then you can change the inside and keep the test.

Run them with `npx vitest`.

## The whole app

```ts playwright.config.ts check=no
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'e2e',
  use: { baseURL: 'http://localhost:5173' },
  webServer: { command: 'npx vite', url: 'http://localhost:5173' },
});
```

```ts e2e/order.spec.ts check=no
import { expect, test } from '@playwright/test';

test('someone orders a tea', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Customer').fill('Nadia');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Saved the order of Nadia.')).toBeVisible();
});
```

Run it with `npx playwright test`. It starts your app, opens a real browser and ends both.

`getByRole` and `getByLabel` find things as a screen reader does. When a test cannot find your button that way, some people cannot either.

## What only a real browser knows

`happy-dom` has no layout: nothing there has a size or a place. Test menus that open beside a button, dragging, scrolling and the focus of dialogs in the third kind.
