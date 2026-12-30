# 6. A second page

The desk gets a page for the stock. Each page has its own address, so that people can open it directly, send it to someone and use the Back button.

```tsx src/app.tsx live height=240
import { For } from '@brishstack/js';
import { Link, memory, Outlet, Route, Router } from '@brishstack/router';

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

const findTea = (id: string) => {
  const tea = stock.find((each) => each.id === id);
  if (!tea) throw new Error(`There is no tea called ${id}.`);
  return tea;
};

export default () => (
  <Router history={memory('/')} afterMove={false}>
    <Route path="/" view={Desk}>
      <Route path="/" view={Orders} title="Orders" />
      <Route path="/stock" view={Stock} title="Stock" />
      <Route path="/stock/:id" view={Tea} load={({ params }) => findTea(params.id)} />
    </Route>
  </Router>
);
```

> [!NOTE]
> `history` and `afterMove` keep the addresses and the title inside this small window. In your app, write only `<Router>`. Then they stand in the address bar and on the tab.

## Routes say which address shows what

- **`<Route>` joins an address and a component.** `<Router>` draws the one that is open.
- **A route can hold others.** `Desk` draws the menu, and `Outlet` is the place where the page inside it goes. The menu stays while the pages change.
- **`:id` stands for any text.** `load` finds the right tea for it, and the page gets it as `props.data`. `load` may also ask a server.
- **`Link` is a normal link.** It can be opened in a new tab. The one that is open gets `aria-current`, and the class `tab` uses that.

## TypeScript can check your links

You can also write the routes as objects, in a file of their own. Then a link to an address that does not exist is an error in your editor, before anyone clicks it. [Tags or objects?](https://router.brishstack.com/docs/components#tags-or-objects)

## Try this

Give the page of a tea a link back to the stock, and add `Sylhet green` to the list. You do not have to touch the routes for that.
