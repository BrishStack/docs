import { createRouter, type History, notFound, route } from '@brishstack/router';
import { Basket } from './pages/basket.tsx';
import { Checkout } from './pages/checkout.tsx';
import { Home } from './pages/home.tsx';
import { Shop } from './pages/shop.tsx';
import { Failed, Missing } from './pages/states.tsx';
import { Tea } from './pages/tea.tsx';
import { Teas } from './pages/teas.tsx';
import { Thanks } from './pages/thanks.tsx';
import { getBest, getTea, getTeas, kinds } from './teas.ts';

/** Where the shop is on its site: `/`, or a folder such as `/examples/shop/`. */
const base = import.meta.env.BASE_URL.replace(/\/$/, '') || undefined;

/** A server makes one for each request. */
export const makeRouter = (options: { history?: History; data?: string | undefined } = {}) =>
  createRouter({
    ...options,
    base,
    error: Failed,
    notFound: { view: Missing, title: 'Not found, Leaf & Co' },
    routes: [
      route('/', {
        view: Shop,
        title: 'Leaf & Co',
        children: [
          route('/', { view: Home, load: getBest, title: 'Leaf & Co, tea from near and far' }),
          route('/teas', {
            view: Teas,
            // Anyone can change the address, so only what is known gets through.
            search: (query) => ({
              kind: kinds.find((kind) => kind === query.get('kind')) ?? '',
              words: (query.get('words') ?? '').slice(0, 100),
              sort: ['least', 'most'].find((sort) => sort === query.get('sort')) ?? '',
            }),
            load: ({ search }) => getTeas(search),
            title: 'All teas, Leaf & Co',
          }),
          route('/teas/:id', {
            view: Tea,
            load: async ({ params }) => {
              const found = await getTea(params.id);
              if (!found) throw notFound();
              return found;
            },
            title: ({ tea }) => `${tea.name} tea, Leaf & Co`,
          }),
          route('/basket', { view: Basket, title: 'Your basket, Leaf & Co' }),
          route('/checkout', { view: Checkout, title: 'Checkout, Leaf & Co' }),
          route('/thanks', { view: Thanks, title: 'Thank you, Leaf & Co' }),
          // Every other address, so that the menu stays.
          route('/*rest', {
            before: () => {
              throw notFound();
            },
          }),
        ],
      }),
    ],
  });
