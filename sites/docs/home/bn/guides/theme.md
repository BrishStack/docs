# সবার জন্য এক থিম

আপনার রং, কোনা আর ফন্ট থাকে একটাই stylesheet-এ। `css`-এর ক্লাস, `ui`-এর component আর আইকন, সবাই ওখান থেকেই নেয়। তাই বদলাতে হয় শুধু এক জায়গায়।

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
        ডার্ক
        <Switch checked={dark()} onCheckedChange={setDark} />
      </label>
      <ThemeScope class={dark() ? 'dark' : 'light'}>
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

কার্ডটা ক্লাস দিয়ে বানানো, বাটন এসেছে `ui` থেকে, পাতাটা `icons` থেকে। ওপরের সুইচের খবর এরা কেউই রাখে না, তবু সবাই একসঙ্গে বদলায়।

## সেটআপ

```css src/app.css
@import "@brishstack/css";
@import "@brishstack/ui/theme.css";

@theme {
  --radius-control: 0.375rem;
  --font-title: Georgia, serif;
}
```

কোনটা আগে কোনটা পরে, সেটা জরুরি: পরেরটাই জেতে। `ui` না লাগলে দ্বিতীয় লাইনটা বাদ দিন।

রঙের কোড হাতে লিখতে যাবেন না। [Theme Builder](https://ui.brishstack.com/builder/)-এ নিজের রং বসালে পুরো একটা স্ক্রিন কেমন দেখাবে সেটা দেখা যায়, লেখা যেন সব সময় পড়া যায় সে খেয়ালও সে রাখে। শেষে কয়েকটা লাইন দেয়, এখানে পেস্ট করলেই হলো।

## রঙের নাম না, কাজের নাম লিখুন

| এটার বদলে | লিখুন | কারণ |
| --- | --- | --- |
| `bg-white` | `bg-surface` | ডার্ক থিমে নিজেই গাঢ় হয়ে যায় |
| `text-black` | `text-ink` | তার ওপরের লেখা তখনো পড়া যায় |
| `border-ash-200` | `border-line` | দুই থিমেই মানায় |
| `bg-leaf-600` | `bg-primary text-on-primary` | আপনার ব্র্যান্ডের রং মেনে চলে |

এই নামগুলো ব্যবহার করলে `dark:` প্রায় লাগেই না। [সব নাম](https://css.brishstack.com/docs/themes#the-colours)

আইকন পাশের লেখার রংই নেয়, ওগুলোর জন্য কিছু করতে হবে না।

## লাইট আর ডার্ক

কিছু না করলে পেজ ডিভাইসের সেটিং মেনে চলে। `<html>`-এ `class="dark"` বা `class="light"` দিলে সেটাই চলবে। ইউজারকে বেছে নিতে দিতে চাইলে, আর সেটা মনে রাখতে চাইলে:

```ts src/theme.ts
export type Theme = 'light' | 'dark' | 'device';

export function setTheme(theme: Theme) {
  const { classList } = document.documentElement;
  classList.remove('light', 'dark');
  if (theme !== 'device') classList.add(theme);
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // কিছু ব্রাউজার সেভ করতে দেয় না। তখন পেজ বন্ধ করা পর্যন্তই মনে থাকবে।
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

এই অংশটা পেজের ভেতরেই থাকতে হবে। আলাদা ফাইলে রাখলে চলতে দেরি হয়ে যায়, আর ডার্ক পেজ খোলার সময় এক ঝলক সাদা দেখা যায়।

নিজের ক্লাসে `dark:` লিখলে সেটাকেও এই class মেনে চলতে বলে দিন। [কীভাবে](https://css.brishstack.com/docs/themes#dark)

## এক পেজে দুই থিম

ওপরের উদাহরণের মতো `ThemeScope` দিয়ে পেজের একটা অংশে আলাদা থিম দেওয়া যায়। ওখান থেকে খোলা মেনু আর ডায়ালগও একই থিমে থাকে। [আরও জানুন](https://ui.brishstack.com/docs/theming#one-part-of-the-page)
