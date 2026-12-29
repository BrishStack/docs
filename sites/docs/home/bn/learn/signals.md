# ২. Reactive data

এবার অর্ডারগুলোকে data বানাই। Page একটা list থেকে row-গুলো render করবে, আর কোনো value বদলালে নিজেই update হবে।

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

যেকোনো একটা + চাপুন। ওই row-এর সংখ্যা আর দাম বদলাবে, সঙ্গে মোটও।

## Signal মানে reactive value

`signal(2)` লিখলে দুটো function পাবেন। `bags()` দিয়ে value পড়বেন, `setBags(3)` দিয়ে বদলাবেন।

```ts
import { signal } from '@brishstack/js';

const [bags, setBags] = signal(2);
bags(); // 2
setBags(3);
bags(); // 3
```

JSX-এর `{}`-এর ভেতরে signal পড়লে, signal বদলানোর সঙ্গে সঙ্গে ওই জায়গাটাও update হয়। শুধু ওই জায়গাটাই। Component একবারই run করে, আর যে row-তে কিছু বদলায়নি, সেটা যেমন ছিল তেমনই থাকে। তাই শেষের `()` খুব জরুরি: `{order.bags()}` লিখলে বদলাবে, `{order.bags}` লিখলে বদলাবে না।

## Memo মানে computed value

`memo` একটা function-এর result cache করে রাখে। Dependency বদলালে তবেই আবার হিসাব করে। "এখন মোটটা আবার যোগ করো", এই কথা আপনাকে কোথাও লিখতে হয় না। তাই লিখতে ভুলে যাওয়ারও উপায় নেই।

## `For` দিয়ে list render করা

List-এর প্রতিটা জিনিসের জন্য `For` আপনার function-কে একবার call করে। জিনিসটা যতক্ষণ list-এ আছে, তার row-টাও থেকে যায়। নতুন কিছু যোগ হলে শুধু নতুন row-টাই render হয়।

## নিজে করে দেখুন

মোটের নিচে আরেকটা line দিন, যেটা বলবে সব মিলিয়ে কত প্যাকেট। আরেকটা `memo` হলেই হয়ে যাবে।

[Signal নিয়ে আরও](https://js.brishstack.com/docs)
