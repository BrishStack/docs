import { For, memo, Show, signal } from '@brishstack/js';
import { createRouter, memory, redirect, route, type RouterState } from '@brishstack/router/core';
import { ArrowLeftIcon } from '@brishstack/icons/jsx';

const teas = [
  { id: 'assam', name: 'Assam', price: 14, about: 'Strong and malty. Four minutes.' },
  { id: 'darjeeling', name: 'Darjeeling', price: 18, about: 'Light, like muscat grapes. Three minutes, at 90 °C.' },
  { id: 'sylhet', name: 'Sylhet green', price: 16, about: 'Fresh and grassy. Two minutes, at 80 °C.' },
];
type Tea = (typeof teas)[number];
const wait = (signal: AbortSignal) => new Promise<void>((done) => { const timer = setTimeout(done, 700); signal.addEventListener('abort', () => clearTimeout(timer)); });

// `route` gives back what stands in `view` as it was written. Here that is a name, and `Page` draws it.
const router = createRouter({
  history: memory('/teas'),
  routes: [
    route('/', { before: () => { throw redirect('/teas'); } }),
    route('/teas', {
      view: 'shop',
      search: (query) => ({ sort: query.get('sort') === 'price' ? 'price' : 'name' }),
      children: [
        route('/', { view: 'list' }),
        route('/:id', {
          view: 'tea',
          load: async ({ params, signal }) => {
            await wait(signal);
            const tea = teas.find(({ id }) => id === params.id);
            if (!tea) throw new Error(`We have no tea called “${params.id}”.`);
            return tea;
          },
        }),
      ],
    }),
    route('/files/*path', { view: 'files' }),
  ],
  error: 'failed',
  notFound: { view: 'missing' },
});
const tree = [['/teas', 0], ['/teas/', 1], ['/teas/:id', 1], ['/files/*path', 0]] as const;
const tries = ['/teas?sort=price', '/teas/darjeeling', '/teas/coffee', '/files/2026/rain.pdf', '/nowhere'];

export default () => {
  const [state, setState] = signal<RouterState>(router.state);
  router.subscribe(setState);
  const address = memo(() => state().location.href);
  const page = memo(() => state().matches.at(-1));
  const view = memo(() => page()?.view as string | undefined);
  const inside = memo(() => state().matches[0]?.view === 'shop');
  const link = 'cursor-pointer text-start underline underline-offset-4 hover:no-underline';
  const Path = (props: { to: string; children: string }) => <a href={props.to} class={link} onClick={(event) => { event.preventDefault(); router.visit(props.to); }}>{props.children}</a>;
  const open = (event: SubmitEvent) => {
    event.preventDefault();
    const field = (event.currentTarget as HTMLFormElement).elements.namedItem('address') as HTMLInputElement;
    try { router.visit(field.value.startsWith('/') ? field.value : `/${field.value}`); } catch { field.value = address(); }
  };
  return (
    <div class="w-full text-start">
      <div class="grid overflow-hidden rounded-panel border border-(--brand-line) bg-surface lg:grid-cols-[1fr_20rem]">
        <div class="min-w-0">
          <div class="flex items-center gap-2 border-b border-line bg-soft p-2.5">
            <button type="button" aria-label="Back" class="grid size-10 cursor-pointer place-items-center rounded-row text-xl hover:bg-canvas disabled:opacity-40" disabled={state().position === 0} onClick={() => router.back()}><ArrowLeftIcon /></button>
            <form class="min-w-0 flex-1" onSubmit={open}><input name="address" aria-label="Address" spellcheck="false" autocapitalize="off" class="input h-10 w-full rounded-full px-4 font-mono text-base" value={address()} /></form>
          </div>
          <div class="h-0.5 overflow-hidden"><div class={`h-full bg-(--brand) transition-all ${state().status === 'loading' ? 'w-4/5 duration-700' : 'w-0 duration-0'}`} /></div>
          <div class="flex min-h-72 flex-col gap-5 p-5 text-lg sm:p-7" aria-live="polite" aria-busy={String(state().status === 'loading')}>
            <Show when={inside()}>
              <nav aria-label="Teas" class="flex flex-wrap gap-x-5 gap-y-1 border-b border-line pb-4 text-base">
                <Path to="/teas">All teas</Path><For each={teas}>{(tea) => <Path to={`/teas/${tea.id}`}>{tea.name}</Path>}</For>
              </nav>
            </Show>
            <Show when={view() === 'list'}>
              <div>
                <div class="flex items-baseline justify-between"><p class="text-2xl font-semibold">Teas</p><span class="text-base text-quiet">Sorted by {String(state().search.sort)}</span></div>
                <ul class="mt-3">
                  <For each={teas.toSorted((a, b) => (state().search.sort === 'price' ? a.price - b.price : a.name.localeCompare(b.name)))}>{(tea) => <li class="flex justify-between border-t border-line py-2.5"><Path to={`/teas/${tea.id}`}>{tea.name}</Path><span class="tabular-nums">€{tea.price}</span></li>}</For>
                </ul>
              </div>
            </Show>
            <Show when={view() === 'tea' ? (page()?.data as Tea) : undefined}>
              {(tea) => <div><p class="text-2xl font-semibold">{tea().name}</p><p class="mt-2">{tea().about}</p><p class="mt-2 font-semibold tabular-nums">€{tea().price}</p></div>}
            </Show>
            <Show when={view() === 'files'}><div><p class="text-2xl font-semibold">A file</p><p class="mt-2 font-mono text-base">{state().params.path || '(the whole folder)'}</p></div></Show>
            <Show when={view() === 'failed'}><div><p class="text-2xl font-semibold">That did not work</p><p class="mt-2 text-danger-text">{(page()?.error as Error | undefined)?.message}</p><p class="mt-2 text-quiet">The menu above belongs to the outer route, so it stays.</p></div></Show>
            <Show when={view() === 'missing' || !page()}><div><p class="text-2xl font-semibold">There is no such page</p><p class="mt-2 text-quiet">No route has this address. A server would answer 404.</p></div></Show>
          </div>
        </div>
        <div class="border-line bg-soft p-5 text-base max-lg:border-t lg:border-s">
          <p class="text-quiet">Routes</p>
          <ul class="mt-1.5 grid gap-0.5 font-mono text-sm">
            <For each={tree}>
              {([path, deep]) => {
                const on = () => state().matches.some((match) => match.path === path || (path === '/teas/' && match.path === '/teas' && match.route !== state().matches[0]?.route));
                return <li class={`rounded-row px-2.5 py-1.5 ${deep ? 'ms-5' : ''} ${on() ? 'bg-(--brand) text-white' : ''}`}>{deep ? path.slice(5) : path}</li>;
              }}
            </For>
          </ul>
          <p class="mt-4 text-quiet">What the page gets</p>
          <pre class="mt-1 min-h-12 font-mono text-sm/6 whitespace-pre-wrap">{`params ${JSON.stringify(state().params)}\nsearch ${JSON.stringify(state().search)}`}</pre>
        </div>
      </div>
      <div class="mt-3 flex flex-wrap items-center gap-2 text-base" role="group" aria-label="Try an address">
        <span class="me-1">Try</span>
        <For each={tries}>{(each) => <button type="button" class="min-h-9 cursor-pointer rounded-full border border-(--brand-line) bg-surface px-3.5 font-mono text-sm hover:border-ink" onClick={() => router.visit(each)}>{each}</button>}</For>
      </div>
    </div>
  );
};
