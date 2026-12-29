# ৬. Routing

এবার স্টকের জন্য আলাদা একটা page। প্রতিটা page-এর নিজের URL থাকবে, যাতে সরাসরি খোলা যায়, কাউকে link পাঠানো যায়, আর Back button-ও ঠিকমতো কাজ করে।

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
> এই ছোট window-র ভেতরে URL রাখার জন্যই `history: memory('/')`। নিজের app-এ line-টা বাদ দিন, তাহলে URL browser-এর address bar-এ দেখা যাবে।

## Route ঠিক করে কোন URL-এ কী দেখাবে

- **Nested route।** `Desk` menu-টা render করে, আর `Outlet`-এর জায়গায় child route-এর page বসে। Page বদলালেও menu যেমন ছিল তেমনই থাকে।
- **`:id` হলো dynamic param।** `load` ওটা দেখে ঠিক চা-টা খুঁজে আনে, আর page সেটা পায় `props.data`-তে। `load`-এর ভেতরে API call-ও করতে পারেন।
- **`Link` আসলে সাধারণ `<a>`-ই।** নতুন tab-এও খোলা যায়। এখন যে page-এ আছেন, তার link-এ `aria-current` বসে, আর `tab`-এর class-গুলো সেটা দেখেই রং বদলায়।

## Type-safe link

আর কয়েকটা line লিখলে, যে URL নেই সেখানে link দিলে editor-ই type error দেখাবে, কেউ click করার আগেই। [Type-safe link](https://router.brishstack.com/docs)

## নিজে করে দেখুন

চায়ের page-এ স্টকে ফেরার একটা link দিন, আর list-এ `সিলেট গ্রিন` যোগ করুন। এর জন্য route বদলাতেই হবে না।
