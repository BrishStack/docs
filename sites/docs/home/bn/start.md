# ছোট একটা app দিয়ে শুরু করুন

চলুন একটা চায়ের list বানাই, যেখানে নতুন চা যোগ করা যায়। লাগবে `@brishstack/js` আর `@brishstack/css`, সময় মিনিট পাঁচেক। শেষে জিনিসটা এমন দাঁড়াবে (color-গুলো এই site-এর):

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

## Package-গুলো install করুন

Release-এর পর কাজটা একদম সহজ: `npm create brishstack` চালাবেন, [CLI](cli.md) জিজ্ঞেস করবে কোন template, কোন theme আর কোন package চান, তারপর project রেডি করে সরাসরি `brishstack dev`-এ নিয়ে যাবে।

> [!NOTE]
> Package-গুলো এখনো npm-এ আসেনি। তাই আপাতত যে দুটো লাগবে, নিজে build করে নিতে হবে। Node 22.12 বা তার নতুন version লাগবে। প্রথম release-এর পর এই পুরো অংশের বদলে একটা `npm install`-ই যথেষ্ট।

```sh
git clone https://github.com/BrishStack/js.git
git clone https://github.com/BrishStack/css.git
(cd js && npm ci && npm run build)
(cd css && npm ci && npm run build)
```

এবার পাশে app-এর জন্য একটা folder বানান:

```sh
mkdir tea && cd tea
npm init -y
npm install ../js/packages/signals ../js/packages/core ../js/packages/web ../css
npm install --save-dev ../js/packages/compiler vite
```

## App-টা লিখুন

ওপরের code-টাই পুরো app। ওটা `src/app.tsx`-এ রাখুন। চালু করার জন্য আরও তিনটা ছোট file লাগবে:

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

আর page-টা, মানে `index.html`:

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

## এবার run করুন

```sh
npx vite
```

Terminal-এ যে URL-টা আসবে, সেটা browser-এ খুলুন। কাজ শেষ হলে `npx vite build` দিন, পুরো app `dist` folder-এ চলে আসবে।

## তারপর?

- [ধাপে ধাপে শিখুন](learn/index.md): এরকম একটা page থেকেই পুরো app বানাবেন, একেক ধাপে একেকটা package।
- [React বা Vue জানেন?](from-react.md) তাহলে বেশির ভাগই চেনা লাগবে। আলাদা শুধু একটা জায়গায়।
- [Signal আর component](https://js.brishstack.com/docs): `signal`, `For` আর `{}`-এর ভেতরে আসলে কী হয়।
- [Class দিয়ে styling](https://css.brishstack.com/docs): color, custom value, আর বাকি সব class।
- [কোন package কী কাজের](packages.md), যখন জানেন ঠিক কী দরকার।
