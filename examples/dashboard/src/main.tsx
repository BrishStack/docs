import './app.css';
import { render } from '@brishstack/web';
import { hash, notFound, Route, Router } from '@brishstack/router';
import { getLive } from './live.ts';
import { Office } from './office.tsx';
import { Customers } from './pages/customers.tsx';
import { Order } from './pages/order.tsx';
import { OrderList, Orders } from './pages/orders.tsx';
import { Overview } from './pages/overview.tsx';
import { Settings } from './pages/settings.tsx';
import { Stock } from './pages/stock.tsx';
import { Failed, Loading, Missing } from './pages/states.tsx';
import { getCustomers, getOrder, getOrders, getShop, getTeas } from './server.ts';

const App = () => (
  // Addresses after a `#` work on every server. With your own server, leave out `history`.
  <Router history={hash()} pending={Loading} error={Failed} notFound={{ view: Missing, title: 'Not found, Leaf & Co' }}>
    <Route path="/" view={Office} load={getLive} title="Leaf & Co">
      <Route path="/" view={Overview} title="Overview, Leaf & Co" />
      {/* The filters stay in the outer route, so typing goes on while the list inside loads. */}
      <Route
        path="/orders"
        view={Orders}
        search={(query) => ({
          words: query.get('words') ?? '',
          state: query.get('state') ?? '',
          sort: query.get('sort') ?? '',
          page: Math.max(1, Math.trunc(Number(query.get('page'))) || 1),
        })}
      >
        <Route path="/" view={OrderList} load={({ search, signal }) => getOrders(search, signal)} title="Orders, Leaf & Co" />
      </Route>
      <Route
        path="/orders/:id"
        view={Order}
        load={async ({ params, signal }) => {
          const order = await getOrder(Number(params.id), signal);
          if (!order) throw notFound();
          return order;
        }}
        title={(order) => `Order ${order.id}, Leaf & Co`}
      />
      <Route path="/customers" view={Customers} load={({ signal }) => getCustomers(signal)} title="Customers, Leaf & Co" />
      <Route path="/stock" view={Stock} load={({ signal }) => getTeas(signal)} title="Stock, Leaf & Co" />
      <Route path="/settings" view={Settings} load={({ signal }) => getShop(signal)} title="Settings, Leaf & Co" />
      {/* Every other address, so that the menu stays. */}
      <Route
        path="/*rest"
        before={() => {
          throw notFound();
        }}
      />
    </Route>
  </Router>
);

render(() => <App />, document.querySelector('#app') as HTMLElement);
