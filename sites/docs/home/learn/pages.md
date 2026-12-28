# 6. A second page

The desk gets a page for the stock. Each page has its own address, so that people can open it directly, send it to someone and use the Back button.

```tsx src/app.tsx live height=240
import { For } from '@brishstack/js';
import { createRouter, Link, memory, Outlet, RouterView, route } from '@brishstack/router';

const stock = [
  { id: 'assam', name: 'Assam', bags: 42 },
  { id: 'darjeeling', name: 'Darjeeling', bags: 7 },
];
const tab = 'rounded-row px-3 py-2 aria-[current]:bg-soft aria-[current]:font-semibold';

const Desk = () => (
  <section class="card w-full max-w-xl">
    <nav aria-label="Desk" class="flex gap-1 border-b border-line p-3">
      <Link to="/" class={tab}>
        Orders
      </Link>
      <Link to="/stock" class={tab}>
        Stock
      </Link>
    </nav>
    <div class="p-5">
      <Outlet />
    </div>
  </section>
);

const Orders = () => <p>Three orders wait to be packed.</p>;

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
    <strong>{props.data.name}</strong>: {props.data.bags} bags left.
  </p>
);

const router = createRouter({
  history: memory('/'),
  routes: [
    route('/', {
      view: Desk,
      children: [
        route('/', { view: Orders, title: 'Orders' }),
        route('/stock', { view: Stock, title: 'Stock' }),
        route('/stock/:id', {
          view: Tea,
          load: ({ params }) => {
            const tea = stock.find(({ id }) => id === params.id);
            if (!tea) throw new Error(`There is no tea called ${params.id}.`);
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
> `history: memory('/')` keeps the addresses inside this small window. In your app, leave that line out. Then they stand in the address bar.

## Routes say which address shows what

- **A route can hold others.** `Desk` draws the menu, and `Outlet` is the place where the page inside it goes. The menu stays while the pages change.
- **`:id` stands for any text.** `load` finds the right tea for it, and the page gets it as `props.data`. `load` may also ask a server.
- **`Link` is a normal link.** It can be opened in a new tab. The one that is open gets `aria-current`, and the class `tab` uses that.

## TypeScript knows your addresses

With a few more lines, a link to an address that does not exist is an error in your editor, before anyone clicks it. [Checked links](https://router.brishstack.com/docs)

## Try this

Give the page of a tea a link back to the stock, and add `Sylhet green` to the list. You do not have to touch the routes for that.
