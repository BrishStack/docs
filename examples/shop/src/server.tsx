import { memory, pageData, RouterView } from '@brishstack/router';
import { escapeHtml, renderToString } from '@brishstack/web/server';
import { check, type Line, type Person, take } from './order.ts';
import { makeRouter } from './router.tsx';
import { allTeas, teaOf } from './teas.ts';

const ABOUT = 'Twelve teas from near and far, packed in Dhaka. A made-up shop: an example app made with BrishStack.';

/** Draws the page of an address, for the places in `index.html`. */
export async function draw(address: string) {
  const router = makeRouter({ history: memory(address) });
  try {
    const { code, redirected, title, params } = await router.ready();
    if (redirected !== undefined) return { code: 302, location: redirected };
    return {
      code,
      title: escapeHtml(title ?? 'Leaf & Co'),
      about: escapeHtml(teaOf(params.id ?? '')?.about ?? ABOUT),
      app: renderToString(() => <RouterView router={router} />),
      data: `<script type="application/json" id="data">${pageData(router)}</script>`,
    };
  } finally {
    router.stop();
  }
}

/** Takes an order that someone sent. Anything can be in it. */
export function order(sent: unknown) {
  const { person, lines } = (sent ?? {}) as { person?: Person; lines?: Line[] };
  const problems = check((person ?? {}) as Person, lines);
  if (Object.keys(problems).length) return { code: 422, answer: { problems } };
  return { code: 200, answer: { placed: take(person as Person, lines as Line[]) } };
}

/** Every address that does not depend on a person or a query, for `make-pages.mjs`. */
export const addresses = ['/', '/teas', ...allTeas.map(({ id }) => `/teas/${id}`), '/basket', '/checkout', '/thanks'];
