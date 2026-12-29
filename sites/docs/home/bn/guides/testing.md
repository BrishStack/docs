# Testing

Test তিন রকম, fast থেকে slow। Unit test লিখুন প্রচুর, component test কিছু, আর end-to-end test অল্প কয়েকটা।

| কী test করছেন | প্রশ্নটা | সময় |
| --- | --- | --- |
| Unit | Function ঠিক result দিচ্ছে তো? | কয়েক ms |
| Component | ঠিক জিনিসটা render হচ্ছে তো? | আরেকটু বেশি |
| End-to-end (E2E) | User যে কাজে এসেছে, সেটা করতে পারছে তো? | এক সেকেন্ড বা তার বেশি |

## Setup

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

Vitest আপনার app-এর setting-ই ব্যবহার করে, তাই app-এর মতো test-এও JSX চলে। `happy-dom` হলো browser ছাড়া একটা DOM।

এখানে test করছি [form-এর guide-এর form-টা](forms.md)। ধরে নিচ্ছি `check` আছে `src/order.ts`-এ, আর form-টা `src/order-form.tsx`-এ, যেটা `send` নেয় prop হিসেবে।

## Unit test

```ts test/order.test.ts
import { expect, test } from 'vitest';
import { check } from '../src/order.js';

test('অর্ডারে নাম আর অন্তত এক প্যাকেট লাগে', () => {
  expect(check({ name: 'নাদিয়া', bags: 2 })).toEqual({});
  expect(check({ name: ' ', bags: 0 })).toEqual({
    name: 'কাস্টমারের নাম লিখুন।',
    bags: 'অন্তত এক প্যাকেট নিন।',
  });
});
```

App-এর যত বেশি কাজ এরকম function-এ রাখবেন, slow test-গুলো তত কম লাগবে।

## Component test

```tsx test/order-form.test.tsx
import { render } from '@brishstack/web';
import { afterEach, expect, test, vi } from 'vitest';
import { OrderForm } from '../src/order-form.js';

let remove = () => {};
afterEach(() => {
  remove();
  document.body.replaceChildren();
});

test('Save না হলেও লেখা থেকে যায়', async () => {
  const send = vi.fn().mockRejectedValue(new Error('offline'));
  remove = render(() => <OrderForm send={send} />, document.body);

  const name = document.querySelector<HTMLInputElement>('[name=name]')!;
  name.value = 'নাদিয়া';
  document.querySelector('form')!.requestSubmit();

  await vi.waitFor(() => expect(document.body.textContent).toContain('আবার চেষ্টা করুন'));
  expect(send).toHaveBeenCalledWith({ name: 'নাদিয়া', bags: 1 });
  expect(name.value).toBe('নাদিয়া');
});
```

- **`render` একটা function ফেরত দেয়, যেটা component-টা সরিয়ে ফেলে।** প্রতিটা test-এর পর ওটা call করুন, তাহলে একটা test আরেকটাকে affect করবে না।
- **State বদলালে DOM-ও তখনই update হয়।** অপেক্ষা করতে হয় শুধু সেটার জন্য, যেটার জন্য আপনার code নিজেই অপেক্ষা করছে, যেমন API response।
- **User যা দেখে, সেটা test করুন,** implementation detail না। তাহলে পরে refactor করলেও test ভাঙবে না।

চালান `npx vitest` দিয়ে।

## End-to-end test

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

test('কেউ একটা চা অর্ডার করে', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('কাস্টমার').fill('নাদিয়া');
  await page.getByRole('button', { name: 'Save করুন' }).click();
  await expect(page.getByText('নাদিয়া: অর্ডার save হয়েছে।')).toBeVisible();
});
```

চালান `npx playwright test` দিয়ে। সে নিজেই আপনার app চালু করে, আসল একটা browser খোলে, আর শেষে দুটোই বন্ধ করে দেয়।

`getByRole` আর `getByLabel` element খোঁজে screen reader-এর মতো করে। Test যদি এভাবে আপনার button খুঁজে না পায়, কিছু মানুষও পাবে না।

## যা শুধু আসল browser-ই বোঝে

`happy-dom`-এ layout বলে কিছু নেই, element-এর size বা position-ও নেই। তাই button-এর পাশে খোলা menu, drag, scroll আর dialog-এর focus, এগুলো E2E test-এই করুন।
