# ৫. Custom component

দোকানের মালিক চান, filter-এর button-গুলো দেখতে হবে চায়ের কৌটার tag-এর মতো। `ui`-তে এমন কিছু নেই। তাই behaviour নিন `primitives` থেকে, আর design-টা করুন নিজের মতো।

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
        aria-label="অর্ডার filter"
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

একটা tag-এ click করুন। তারপর keyboard দিয়ে try করুন: Tab চাপলে tag-গুলোতে যাবে, arrow key-তে এক tag থেকে আরেকটায়, আর Space চাপলে select হবে।

## Headless component

Primitive সাধারণ HTML element render করে, সঙ্গে ARIA role, keyboard navigation আর state handle করে। Styling পুরোটা আপনার। কোন tag এখন selected, সেটা থাকে `data-state` attribute-এ, আর আপনার class সেটা দেখেই কাজ করে:

- `data-[state=on]:bg-turmeric-300` কাজ করে শুধু selected tag-এ।
- Selected tag-এ আবার চাপলে সেটা unselect হয়। তখন `onValueChange` একটা empty string পাঠায়, আর আমরা `সব`-এ ফিরে যাই।

## কখন কোনটা

আপনার product-এর বেশির ভাগ জিনিসই সাধারণ, ওগুলোর জন্য `ui` নিন। যে দু-একটা জিনিসে নিজের ছাপ থাকা চাই, শুধু সেগুলোর জন্য `primitives`। [৪৫টাই দেখুন](https://primitives.brishstack.com/docs/components)

## নিজে করে দেখুন

কয়টা অর্ডার দেখা যাচ্ছে, সেটা লিখে দিন। Tag-এর নিচে `<p role="status">` দিয়ে ভেতরে `{shown().length}টা অর্ডার` বসান। এই role থাকলে সংখ্যা বদলালেই screen reader সেটা বলে দেয়।
