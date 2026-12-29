# একটি ছোট অ্যাপ দিয়ে শুরু করুন

চায়ের একটি তালিকা, যাতে নতুন নাম যোগ করা যায়। বানানো হয়েছে `@brishstack/js` আর `@brishstack/css` দিয়ে। সময় লাগবে মিনিট পাঁচেক। শেষে যা পাবেন, তা এই সাইটের রঙে এমন দেখায়:

```tsx src/app.tsx live height=300
import { For, signal } from '@brishstack/js';

export default function App() {
  const [teas, setTeas] = signal(['আসাম', 'দার্জিলিং']);
  const [name, setName] = signal('');

  const add = (event: SubmitEvent) => {
    event.preventDefault();
    if (!name().trim()) return;
    setTeas([...teas(), name().trim()]);
    setName('');
  };

  return (
    <section class="card w-full max-w-sm p-5">
      <h2 class="text-lg font-semibold">{teas().length.toLocaleString('bn')}টি চা</h2>
      <ul class="my-3">
        <For each={teas()}>{(tea) => <li>{tea}</li>}</For>
      </ul>
      <form class="flex gap-2" onSubmit={add}>
        <input class="input" aria-label="নতুন চা" value={name()} onInput={(event) => setName(event.currentTarget.value)} />
        <button type="submit" class="btn btn-primary">
          যোগ করুন
        </button>
      </form>
    </section>
  );
}
```

## প্যাকেজগুলো নিন

প্রকাশের পর শুরু করার সবচেয়ে সহজ পথ হবে [BrishStack CLI](cli.md)। `npm create brishstack` লিখলে সেটি আপনাকে কয়েকটি প্রশ্ন করবে, আর উত্তর অনুযায়ী প্রজেক্ট সাজিয়ে দেবে।

> [!NOTE]
> প্যাকেজগুলো এখনো npm-এ নেই। তাই যে দুটি দরকার, সেগুলো নিজে বিল্ড করতে হবে। Node 22.12 বা তার পরের সংস্করণ লাগবে। প্রথম প্রকাশের পর এই অংশের বদলে একটি `npm install` লিখলেই চলবে।

```sh
git clone https://github.com/BrishStack/js.git
git clone https://github.com/BrishStack/css.git
(cd js && npm ci && npm run build)
(cd css && npm ci && npm run build)
```

এবার এগুলোর পাশে অ্যাপের জন্য একটি ফোল্ডার বানান:

```sh
mkdir tea && cd tea
npm init -y
npm install ../js/packages/signals ../js/packages/core ../js/packages/web ../css
npm install --save-dev ../js/packages/compiler vite
```

## অ্যাপটি লিখুন

ওপরের কোডটিই অ্যাপ। সেটি `src/app.tsx` ফাইলে রাখুন। অ্যাপ চালু করতে আরও তিনটি ছোট ফাইল লাগবে:

```ts vite.config.ts
import brishstack from '@brishstack/compiler/vite';
import { brishstackCss } from '@brishstack/css/vite';
import { defineConfig } from 'vite';

export default defineConfig({ plugins: [brishstackCss(), brishstack()] });
```

```tsx src/main.tsx
import { render } from '@brishstack/web';
import './app.css';
import App from './app.js';

render(() => <App />, document.querySelector('main')!);
```

```css src/app.css
@import "@brishstack/css";
```

আর পেজটি, `index.html`:

```html index.html
<!doctype html>
<html lang="bn">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>চা</title>
  </head>
  <body>
    <main></main>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

## চালিয়ে দেখুন

```sh
npx vite
```

যে ঠিকানাটি দেখাবে, সেটি ব্রাউজারে খুলুন। `npx vite build` লিখলে তৈরি অ্যাপটি `dist` ফোল্ডারে জমা হবে।

## এরপর কী

নিচের পেজগুলো আপাতত ইংরেজিতে।

- [ধাপে ধাপে শেখা](learn/index.md): এমন একটি পেজ থেকে পুরো একটি অ্যাপ, একবারে একটি করে প্যাকেজ।
- [React বা Vue থেকে এলে](from-react.md): যা আপনি আগে থেকেই জানেন, আর যে একটি জায়গায় পার্থক্য।
- [সিগন্যাল ও কম্পোনেন্ট](https://js.brishstack.com/docs): `signal`, `For` আর ব্র্যাকেটগুলো কী করে।
- [ক্লাস দিয়ে সাজানো](https://css.brishstack.com/docs): রং, নিজের মান আর আরও ক্লাস।
- [কোন প্যাকেজ](packages.md) কী করে, যখন জানেন আপনার কী দরকার।
