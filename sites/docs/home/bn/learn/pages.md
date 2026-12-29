# ৬. আরেকটা পেজ

এবার স্টকের জন্য আলাদা একটা পেজ। প্রতিটা পেজের নিজের ঠিকানা থাকবে, যাতে সরাসরি খোলা যায়, কাউকে লিংক পাঠানো যায়, আর Back বাটনও ঠিকমতো কাজ করে।

```tsx src/app.tsx live height=240
import { For } from '@brishstack/js';
import { createRouter, Link, memory, Outlet, RouterView, route } from '@brishstack/router';

const stock = [
  { id: 'assam', name: 'আসাম', bags: 42 },
  { id: 'darjeeling', name: 'দার্জিলিং', bags: 7 },
];
const tab = 'rounded-row px-3 py-2 aria-[current]:bg-soft aria-[current]:font-semibold';

const Desk = () => (
  <section class="card w-full max-w-xl">
    <nav aria-label="ডেস্ক" class="flex gap-1 border-b border-line p-3">
      <Link to="/" class={tab}>
        অর্ডার
      </Link>
      <Link to="/stock" class={tab}>
        স্টক
      </Link>
    </nav>
    <div class="p-5">
      <Outlet />
    </div>
  </section>
);

const Orders = () => <p>তিনটা অর্ডার প্যাক করা বাকি।</p>;

const Stock = () => (
  <ul class="grid gap-2">
    <For each={stock}>
      {(tea) => (
        <li>
          <Link to="/stock/:id" params={{ id: tea.id }} class="underline">
            {tea.name}
          </Link>
        </li>
      )}
    </For>
  </ul>
);

const Tea = (props: { data: (typeof stock)[number] }) => (
  <p>
    <strong>{props.data.name}</strong>: আর {props.data.bags} প্যাকেট আছে।
  </p>
);

const router = createRouter({
  history: memory('/'),
  routes: [
    route('/', {
      view: Desk,
      children: [
        route('/', { view: Orders, title: 'অর্ডার' }),
        route('/stock', { view: Stock, title: 'স্টক' }),
        route('/stock/:id', {
          view: Tea,
          load: ({ params }) => {
            const tea = stock.find(({ id }) => id === params.id);
            if (!tea) throw new Error(`${params.id} নামে কোনো চা নেই।`);
            return tea;
          },
        }),
      ],
    }),
  ],
});

export default () => <RouterView router={router} />;
```

> [!NOTE]
> এই ছোট জানালার ভেতরে ঠিকানা রাখার জন্যই `history: memory('/')`। নিজের অ্যাপে লাইনটা বাদ দিন, তাহলে ঠিকানা ব্রাউজারের address bar-এ দেখা যাবে।

## কোন ঠিকানায় কী, সেটা বলে route

- **একটা route-এর ভেতরে আরও route থাকতে পারে।** `Desk` মেনুটা আঁকে, আর `Outlet` হলো সেই জায়গা যেখানে ভেতরের পেজ বসে। পেজ বদলালেও মেনু যেমন ছিল তেমনই থাকে।
- **`:id`-র জায়গায় যেকোনো কিছু আসতে পারে।** `load` ওটা দেখে ঠিক চা-টা খুঁজে আনে, আর পেজ সেটা পায় `props.data`-তে। `load` চাইলে সার্ভার থেকেও আনতে পারে।
- **`Link` একটা সাধারণ লিংকই।** নতুন ট্যাবেও খোলা যায়। এখন যে পেজে আছেন, তার লিংকে `aria-current` বসে, আর `tab`-এর ক্লাসগুলো সেটা দেখেই রং বদলায়।

## TypeScript আপনার সব ঠিকানা চেনে

আর কয়েকটা লাইন লিখলে, যে ঠিকানা নেই সেখানে লিংক দিলে editor-ই লাল দাগ দেবে। কেউ ক্লিক করে ধরা খাওয়ার আগেই। [লিংক যাচাই](https://router.brishstack.com/docs)

## নিজে করে দেখুন

চায়ের পেজে স্টকে ফেরার একটা লিংক দিন, আর লিস্টে `সিলেট গ্রিন` যোগ করুন। এর জন্য route-এ হাতই দিতে হবে না।
