# অ্যাপ টেস্ট করা

টেস্ট তিন রকম, দ্রুত থেকে ধীর। প্রথমটা লিখুন প্রচুর, দ্বিতীয়টা কিছু, আর তৃতীয়টা অল্প কয়েকটা।

| কী টেস্ট করছেন | প্রশ্নটা | সময় |
| --- | --- | --- |
| একটা ফাংশন | হিসাব আর যাচাই ঠিক হচ্ছে তো? | কয়েক মিলিসেকেন্ড |
| একটা component | ঠিক জিনিসটা দেখাচ্ছে তো? | আরেকটু বেশি |
| পুরো অ্যাপ | ইউজার যে কাজে এসেছে, সেটা করতে পারছে তো? | এক সেকেন্ড বা তার বেশি |

## সেটআপ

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

Vitest আপনার অ্যাপের সেটিংই ব্যবহার করে, তাই অ্যাপের মতো টেস্টেও JSX চলে। `happy-dom` হলো ব্রাউজার ছাড়াই একটা পেজ।

এখানে টেস্ট করছি [ফর্মের গাইডের ফর্মটা](forms.md)। ধরে নিচ্ছি `check` আছে `src/order.ts`-এ, আর ফর্মটা `src/order-form.tsx`-এ, যেটা `send` নেয় prop হিসেবে।

## একটা ফাংশন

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

অ্যাপের যত বেশি কাজ এরকম ফাংশনে রাখবেন, ধীর টেস্টগুলো তত কম লাগবে।

## একটা component

```tsx test/order-form.test.tsx
import { render } from '@brishstack/web';
import { afterEach, expect, test, vi } from 'vitest';
import { OrderForm } from '../src/order-form.js';

let remove = () => {};
afterEach(() => {
  remove();
  document.body.replaceChildren();
});

test('সেভ না হলেও লেখা থেকে যায়', async () => {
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

- **`render` একটা ফাংশন ফেরত দেয়, যেটা component-টা সরিয়ে ফেলে।** প্রতিটা টেস্টের পর ওটা ডাকুন, তাহলে একটার জন্য আরেকটা ঝামেলায় পড়বে না।
- **ভ্যালু বদলালে পেজেও তখনই বদলায়।** অপেক্ষা করতে হয় শুধু সেটার জন্য, যেটার জন্য আপনার কোড নিজেই অপেক্ষা করছে, যেমন সার্ভারের উত্তর।
- **ইউজার যা দেখে, সেটা টেস্ট করুন,** কোন signal-এ কী ভ্যালু আছে সেটা না। তাহলে পরে ভেতরের কোড বদলালেও টেস্ট একই থাকবে।

চালান `npx vitest` দিয়ে।

## পুরো অ্যাপ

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
  await page.getByRole('button', { name: 'সেভ করুন' }).click();
  await expect(page.getByText('নাদিয়া: অর্ডার সেভ হয়েছে।')).toBeVisible();
});
```

চালান `npx playwright test` দিয়ে। সে নিজেই আপনার অ্যাপ চালু করে, আসল একটা ব্রাউজার খোলে, আর শেষে দুটোই বন্ধ করে দেয়।

`getByRole` আর `getByLabel` জিনিস খোঁজে screen reader-এর মতো করে। টেস্ট যদি এভাবে আপনার বাটন খুঁজে না পায়, কিছু মানুষও পাবে না।

## যা শুধু আসল ব্রাউজারই বোঝে

`happy-dom`-এ layout বলে কিছু নেই, কোনো জিনিসের মাপ বা জায়গাও নেই। তাই বাটনের পাশে খোলা মেনু, টেনে সরানো, scroll আর ডায়ালগের focus, এগুলো তৃতীয় ধরনের টেস্টেই দেখুন।
