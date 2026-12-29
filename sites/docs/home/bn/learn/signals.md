# ২. সংখ্যা যখন বদলায়

এবার অর্ডারগুলোকে ডেটা বানাই। পেজ একটা লিস্ট থেকে সারিগুলো আঁকবে, আর কোনো সংখ্যা বদলালে নিজেই ঠিক হয়ে যাবে।

```tsx src/app.tsx live height=430
import { For, memo, signal } from '@brishstack/js';

const orders = [
  { name: 'নাদিয়া রহমান', tea: 'দার্জিলিং', price: 180, first: 2 },
  { name: 'তানভীর হাসান', tea: 'আসাম', price: 140, first: 1 },
  { name: 'মেহজাবিন আলম', tea: 'সিলেট গ্রিন', price: 160, first: 4 },
].map(({ first, ...order }) => {
  const [bags, setBags] = signal(first);
  return { ...order, bags, setBags };
});

export default () => {
  const total = memo(() =>
    orders.reduce((sum, order) => sum + order.price * order.bags(), 0),
  );

  return (
    <section class="card w-full max-w-xl">
      <h2 class="px-5 py-4 text-xl font-semibold">অর্ডার</h2>
      <ul>
        <For each={orders}>
          {(order) => (
            <li class="flex items-center gap-4 border-t border-line px-5 py-3">
              <div class="flex-1">
                <p class="font-semibold">{order.name}</p>
                <p class="text-quiet">{order.tea}</p>
              </div>
              <span class="tabular-nums">{order.bags()} ×</span>
              <button
                type="button"
                class="btn btn-sm"
                aria-label={`${order.name}: আরও এক প্যাকেট`}
                onClick={() => order.setBags(order.bags() + 1)}
              >
                +
              </button>
              <span class="w-12 text-end tabular-nums">
                ৳{order.price * order.bags()}
              </span>
            </li>
          )}
        </For>
      </ul>
      <p class="flex justify-between border-t border-line px-5 py-4 font-semibold">
        মোট <span class="tabular-nums">৳{total()}</span>
      </p>
    </section>
  );
};
```

যেকোনো একটা + চাপুন। ওই সারির সংখ্যা আর দাম বদলাবে, সঙ্গে মোটও।

## Signal মানে এমন ভ্যালু, যার খবর রাখা যায়

`signal(2)` লিখলে দুটো ফাংশন পাবেন। `bags()` দিয়ে ভ্যালু পড়বেন, `setBags(3)` দিয়ে বদলাবেন।

```ts
import { signal } from '@brishstack/js';

const [bags, setBags] = signal(2);
bags(); // 2
setBags(3);
bags(); // 3
```

JSX-এর `{}`-এর ভেতরে signal পড়লে, signal বদলানোর সঙ্গে সঙ্গে ওই জায়গাটাও বদলে যায়। শুধু ওই জায়গাটাই। Component চলে একবার, আর যে সারিতে কিছু বদলায়নি, সেখানে হাতই পড়ে না। তাই শেষের `()` খুব জরুরি: `{order.bags()}` লিখলে বদলাবে, `{order.bags}` লিখলে বদলাবে না।

## Memo অন্যদের থেকে হিসাব করে নেয়

`memo` একটা ফাংশনের ফল মনে রাখে। ভেতরে যে ভ্যালুগুলো পড়েছে, তার কোনোটা বদলালে তবেই আবার হিসাব করে। "এখন মোটটা আবার যোগ করো", এই কথা আপনাকে কোথাও লিখতে হয় না। তাই লিখতে ভুলে যাওয়ারও উপায় নেই।

## `For` দিয়ে লিস্ট আঁকা

লিস্টের প্রতিটা জিনিসের জন্য `For` আপনার ফাংশনকে একবার ডাকে। জিনিসটা যতক্ষণ লিস্টে আছে, তার সারিটাও থেকে যায়। নতুন কিছু যোগ হলে শুধু নতুন সারিটাই বানানো হয়।

## নিজে করে দেখুন

মোটের নিচে আরেকটা লাইন দিন, যেটা বলবে সব মিলিয়ে কত প্যাকেট। আরেকটা `memo` হলেই হয়ে যাবে।

[Signal নিয়ে আরও](https://js.brishstack.com/docs)
