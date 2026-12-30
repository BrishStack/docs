import { LeafIcon, ShoppingBagIcon } from '@brishstack/icons/jsx';
import { onMount, Show } from '@brishstack/js';
import { Link, Outlet } from '@brishstack/router';
import { Toaster } from '@brishstack/ui/toast';
import { openBasket, packs } from '../basket.ts';
import { toaster } from '../toaster.ts';

const link =
  'rounded-control px-3 py-2 outline-none hover:bg-soft focus-visible:outline-2 focus-visible:outline-ring data-active:font-semibold data-active:text-primary-text';

/** In the docs there is a page to go back to. */
const inDocs = import.meta.env.BASE_URL.startsWith('/examples/');

/** What stands around every page. */
export function Shop() {
  onMount(openBasket);
  return (
    <div class="flex min-h-dvh flex-col bg-canvas text-ink">
      <Show when={inDocs}>
        <p class="bg-soft px-4 py-2 text-center text-sm">
          An example.{' '}
          <a href="/examples/" class="text-primary-text underline">
            Back to the docs
          </a>
        </p>
      </Show>
      <header class="sticky top-0 z-10 border-b border-line bg-canvas">
        <nav aria-label="Shop" class="mx-auto flex h-16 w-full max-w-5xl items-center gap-1 px-4">
          <Link to="/" class="me-auto flex items-center gap-2 rounded-control py-2 font-heading text-lg font-semibold outline-none focus-visible:outline-2 focus-visible:outline-ring">
            <LeafIcon class="text-primary-text" /> Leaf & Co
          </Link>
          <Link to="/teas" class={link}>
            Teas
          </Link>
          <Link to="/basket" class={`${link} flex items-center gap-2`}>
            <ShoppingBagIcon /> Basket
            <Show when={packs()}>
              <span class="min-w-5 rounded-full bg-primary px-1.5 text-center text-xs/5 text-on-primary tabular-nums">
                {packs()}
                <span class="sr-only"> packs in it</span>
              </span>
            </Show>
          </Link>
        </nav>
      </header>
      <main class="mx-auto grid w-full max-w-5xl flex-1 content-start gap-8 px-4 py-8 sm:py-12">
        <Outlet />
      </main>
      <footer class="border-t border-line px-4 py-8 text-center text-sm text-quiet">
        A made-up shop. Nobody gets an order, and nobody pays.
      </footer>
      <Toaster toaster={toaster} />
    </div>
  );
}
