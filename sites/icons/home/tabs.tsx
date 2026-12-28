import { For, signal } from '@brishstack/js';
import { HeartIcon, HomeIcon, SearchIcon, ShoppingCartIcon, UserIcon } from '@brishstack/icons/jsx';

const places = [['Home', HomeIcon], ['Search', SearchIcon], ['Saved', HeartIcon], ['Basket', ShoppingCartIcon], ['You', UserIcon]] as const;
export default () => {
  const [at, setAt] = signal(2);
  return (
    <div class="grid w-full place-items-center px-3 py-10 sm:px-8">
      <nav aria-label="Tea shop" class="flex w-full max-w-md justify-between rounded-panel border border-line bg-surface p-2 shadow-lg">
        <For each={places}>
          {([name, Sign], i) => (
            <button type="button" aria-current={at() === i() ? 'page' : undefined} onClick={() => setAt(i())} class="grid min-w-14 flex-1 cursor-pointer justify-items-center gap-1 rounded-row py-2 text-sm text-quiet aria-[current]:font-semibold aria-[current]:text-(--brand-text)">
              <Sign size={26} variant={at() === i() ? 'fill' : 'stroke'} />{name}
            </button>
          )}
        </For>
      </nav>
    </div>
  );
};
