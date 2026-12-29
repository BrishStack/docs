# Theming

আপনার color, radius আর font থাকে একটাই stylesheet-এ। `css`-এর class, `ui`-এর component আর icon, সবাই একই token ব্যবহার করে। তাই বদলাতে হয় শুধু এক জায়গায়।

```tsx live height=330
import { LeafIcon } from '@brishstack/icons/jsx';
import { signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { Switch } from '@brishstack/ui/switch';
import { ThemeScope } from '@brishstack/ui/theme-scope';

export default () => {
  const [dark, setDark] = signal(false);
  return (
    <div class="grid w-full max-w-sm gap-4">
      <label class="flex items-center justify-between gap-3">
        Dark
        <Switch checked={dark()} onCheckedChange={setDark} />
      </label>
      <ThemeScope class={`rounded-panel ${dark() ? 'dark' : 'light'}`}>
        <div class="card bg-surface p-5 text-ink">
          <h2 class="flex items-center gap-2 text-lg font-semibold">
            <LeafIcon class="text-success-text" /> সিলেট গ্রিন
          </h2>
          <p class="my-3 text-quiet">বসন্তে তোলা পাতা। আর ৪০ প্যাকেট আছে।</p>
          <Button variant="primary">ঝুড়িতে রাখুন</Button>
        </div>
      </ThemeScope>
    </div>
  );
};
```

Card-টা class দিয়ে বানানো, button এসেছে `ui` থেকে, পাতাটা `icons` থেকে। ওপরের switch-এর খবর এরা কেউই রাখে না, তবু সবাই একসঙ্গে বদলায়।

## Setup

```css src/app.css
@import "@brishstack/css";
@import "@brishstack/ui/theme.css";

@theme {
  --radius-control: 0.375rem;
  --font-title: Georgia, serif;
}
```

কোনটা আগে কোনটা পরে, সেটা জরুরি: পরেরটাই জেতে। `ui` না লাগলে দ্বিতীয় line-টা বাদ দিন।

Color value হাতে লিখতে যাবেন না। [Theme Builder](https://ui.brishstack.com/builder/)-এ নিজের রং বসালে পুরো একটা screen কেমন দেখাবে সেটা দেখা যায়, text contrast-ও সে নিজেই ঠিক রাখে। শেষে কয়েকটা line দেয়, এখানে paste করলেই হলো।

## Semantic color ব্যবহার করুন

| এটার বদলে | লিখুন | কারণ |
| --- | --- | --- |
| `bg-white` | `bg-surface` | Dark mode-এ নিজেই dark হয়ে যায় |
| `text-black` | `text-ink` | Dark mode-এও text পড়া যায় |
| `border-ash-200` | `border-line` | দুই theme-এই মানায় |
| `bg-leaf-600` | `bg-primary text-on-primary` | আপনার brand-এর রং মেনে চলে |

এই নামগুলো ব্যবহার করলে `dark:` প্রায় লাগেই না। [সব নাম](https://css.brishstack.com/docs/themes#the-colours)

Icon পাশের text-এর color-ই নেয়, ওগুলোর জন্য কিছু করতে হবে না।

## Light আর dark mode

কিছু না করলে page system-এর theme follow করে। `<html>`-এ `class="dark"` বা `class="light"` দিলে সেটাই চলবে। User-কে বেছে নিতে দিতে চাইলে, আর সেটা মনে রাখতে চাইলে:

```ts src/theme.ts
export type Theme = 'light' | 'dark' | 'device';

export function setTheme(theme: Theme) {
  const { classList } = document.documentElement;
  classList.remove('light', 'dark');
  if (theme !== 'device') classList.add(theme);
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // কিছু browser save করতে দেয় না। তখন page বন্ধ করা পর্যন্তই মনে থাকবে।
  }
}
```

আর `index.html`-এ, `<head>`-এর একদম শুরুতে:

```html index.html
<script>
  try {
    const theme = localStorage.getItem('theme');
    if (theme === 'light' || theme === 'dark') document.documentElement.classList.add(theme);
  } catch {}
</script>
```

এই অংশটা page-এর ভেতরেই থাকতে হবে। আলাদা file-এ রাখলে চলতে দেরি হয়ে যায়, আর dark page খোলার সময় সাদা flash দেখা যায়।

নিজের class-এ `dark:` লিখলে সেটাকেও class-based করে নিন। [কীভাবে](https://css.brishstack.com/docs/themes#dark)

## এক page-এ দুই theme

ওপরের উদাহরণের মতো `ThemeScope` দিয়ে page-এর একটা অংশে আলাদা theme দেওয়া যায়। ওখান থেকে খোলা menu আর dialog-ও একই theme-এ থাকে। [আরও জানুন](https://ui.brishstack.com/docs/theming#one-part-of-the-page)
