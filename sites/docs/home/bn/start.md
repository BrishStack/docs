# ছোট একটা অ্যাপ দিয়ে শুরু করুন

চলুন একটা চায়ের লিস্ট বানাই, যেখানে নতুন চা যোগ করা যায়। লাগবে `@brishstack/js` আর `@brishstack/css`, সময় মিনিট পাঁচেক। শেষে জিনিসটা এমন দাঁড়াবে (রংগুলো এই সাইটের):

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
      <h2 class="text-lg font-semibold">{teas().length}টা চা</h2>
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

## প্যাকেজগুলো আনুন

রিলিজের পর কাজটা একদম সহজ: `npm create brishstack` চালাবেন, [CLI](cli.md) জিজ্ঞেস করবে কোন template, কোন থিম আর কোন প্যাকেজ চান, তারপর প্রজেক্ট রেডি করে সরাসরি `brishstack dev`-এ নিয়ে যাবে।

> [!NOTE]
> প্যাকেজগুলো এখনো npm-এ আসেনি। তাই আপাতত যে দুটো লাগবে, নিজে build করে নিতে হবে। Node 22.12 বা তার নতুন ভার্সন লাগবে। প্রথম রিলিজের পর এই পুরো অংশের বদলে একটা `npm install`-ই যথেষ্ট।

```sh
git clone https://github.com/BrishStack/js.git
git clone https://github.com/BrishStack/css.git
(cd js && npm ci && npm run build)
(cd css && npm ci && npm run build)
```

এবার পাশে অ্যাপের জন্য একটা ফোল্ডার খুলুন:

```sh
mkdir tea && cd tea
npm init -y
npm install ../js/packages/signals ../js/packages/core ../js/packages/web ../css
npm install --save-dev ../js/packages/compiler vite
```

## অ্যাপটা লিখুন

ওপরের কোডটাই পুরো অ্যাপ। ওটা `src/app.tsx`-এ রাখুন। চালু করার জন্য আরও তিনটা ছোট ফাইল লাগবে:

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

আর পেজটা, মানে `index.html`:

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

## এবার চালান

```sh
npx vite
```

টার্মিনালে যে ঠিকানাটা আসবে, সেটা ব্রাউজারে খুলুন। কাজ শেষ হলে `npx vite build` দিন, পুরো অ্যাপ `dist` ফোল্ডারে চলে আসবে।

## তারপর?

- [ধাপে ধাপে শিখুন](learn/index.md): এরকম একটা পেজ থেকেই পুরো অ্যাপ বানাবেন, একেক ধাপে একেকটা প্যাকেজ।
- [React বা Vue জানেন?](from-react.md) তাহলে বেশির ভাগই চেনা লাগবে। আলাদা শুধু একটা জায়গায়।
- [Signal আর component](https://js.brishstack.com/docs): `signal`, `For` আর `{}`-এর ভেতরে আসলে কী হয়।
- [ক্লাস দিয়ে সাজানো](https://css.brishstack.com/docs): রং, নিজের মাপ, আর বাকি সব ক্লাস।
- [কোন প্যাকেজ কী কাজের](packages.md), যখন জানেন ঠিক কী দরকার।
