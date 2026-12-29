# ৫. নিজের ডিজাইনের component

দোকানের মালিক চান, ফিল্টারের বাটনগুলো দেখতে হবে চায়ের কৌটার ট্যাগের মতো। `ui`-তে এমন কিছু নেই। তাই behaviour নিন `primitives` থেকে, আর ডিজাইনটা করুন নিজের মতো।

```tsx src/app.tsx live height=400
import { For, memo, signal } from '@brishstack/js';
import { ToggleGroup } from '@brishstack/primitives/toggle-group';

const orders = [
  { name: 'নাদিয়া রহমান', tea: 'দার্জিলিং', state: 'নতুন' },
  { name: 'তানভীর হাসান', tea: 'আসাম', state: 'প্যাক করা' },
  { name: 'মেহজাবিন আলম', tea: 'সিলেট গ্রিন', state: 'পাঠানো' },
  { name: 'রাফি আহমেদ', tea: 'আসাম', state: 'নতুন' },
];

const tag =
  'cursor-pointer rounded-s-full rounded-e-md border-2 border-turmeric-600 py-1.5 ps-4 pe-3 ' +
  'data-[state=on]:bg-turmeric-300 data-[state=on]:font-semibold data-[state=on]:text-black';

export default () => {
  const [state, setState] = signal('সব');
  const shown = memo(() =>
    orders.filter((order) => state() === 'সব' || order.state === state()),
  );

  return (
    <section class="card w-full max-w-xl">
      <ToggleGroup.Root
        aria-label="অর্ডার ফিল্টার"
        type="single"
        value={state()}
        onValueChange={(value) => setState(value || 'সব')}
        class="flex flex-wrap gap-2 px-5 py-4"
      >
        <For each={['সব', 'নতুন', 'প্যাক করা', 'পাঠানো']}>
          {(name) => (
            <ToggleGroup.Item value={name} class={tag}>
              {name}
            </ToggleGroup.Item>
          )}
        </For>
      </ToggleGroup.Root>
      <ul>
        <For each={shown()}>
          {(order) => (
            <li class="flex items-center gap-4 border-t border-line px-5 py-3">
              <p class="flex-1 font-semibold">{order.name}</p>
              <p class="text-quiet">{order.tea}</p>
            </li>
          )}
        </For>
      </ul>
    </section>
  );
};
```

একটা ট্যাগে ক্লিক করুন। তারপর কিবোর্ড দিয়ে চালান: Tab চাপলে ট্যাগগুলোতে যাবে, তীর চিহ্নে এক ট্যাগ থেকে আরেকটায়, আর Space চাপলে বেছে নেবে।

## Behaviour আছে, ডিজাইন নেই

Primitive সাদামাটা কিছু HTML আঁকে, আর তার সঙ্গে role, কিবোর্ড আর state-এর কাজটা করে দেয়। বাকিটা আপনার। কোন ট্যাগ এখন বাছা, সেটা সে HTML-এই লিখে রাখে, আর আপনার ক্লাস সেখান থেকে পড়ে নেয়:

- `data-[state=on]:bg-turmeric-300` কাজ করে শুধু বেছে নেওয়া ট্যাগে।
- বাছা ট্যাগে আবার চাপলে সেটা ছেড়ে দেয়। তখন `onValueChange` একটা খালি লেখা পাঠায়, আর আমরা `সব`-এ ফিরে যাই।

## কখন কোনটা

আপনার প্রোডাক্টের বেশির ভাগ জিনিসই সাধারণ, ওগুলোর জন্য `ui` নিন। যে দু-একটা জিনিসে নিজের ছাপ থাকা চাই, শুধু সেগুলোর জন্য primitive। [৪৫টাই দেখুন](https://primitives.brishstack.com/docs/components)

## নিজে করে দেখুন

কয়টা অর্ডার দেখা যাচ্ছে, সেটা লিখে দিন। ট্যাগের নিচে `<p role="status">` দিয়ে ভেতরে `{shown().length}টা অর্ডার` বসান। এই role থাকলে সংখ্যা বদলালেই screen reader সেটা বলে দেয়।
