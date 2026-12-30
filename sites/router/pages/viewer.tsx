import { For, memo, Show, signal } from '@brishstack/js';
import { Select } from '@brishstack/ui/select';
import { ChevronDownIcon } from '@brishstack/icons/jsx';
import { answer, read, write } from '../tools/routes.ts';

const starts: Record<string, { routes: string; tries: string[] }> = {
  'A shop': {
    routes: '/\n  /\n  /teas\n    /\n    /new\n    /:id\n  /files/*path\n  /*rest',
    tries: ['/', '/teas', '/teas/new', '/teas/assam?sort=price', '/files/2026/rain.pdf', '/nowhere'],
  },
  'Two languages': {
    routes: '/:lang?/about\n/:lang?/news/:year/:slug\n/en\n/bn',
    tries: ['/about', '/bn/about', '/en/news/2026/rain', '/bn', '/news/2026'],
  },
  'Two that clash': { routes: '/orders/:id\n/orders/:name\n/orders/new', tries: ['/orders/42', '/orders/new'] },
};
const names = Object.keys(starts);

export default () => {
  const [routes, setRoutes] = signal(starts[names[0]!]!.routes);
  const [address, setAddress] = signal('/teas/assam?sort=price');
  const [tries, setTries] = signal(starts[names[0]!]!.tries);
  const found = memo(() => answer(routes(), address()));
  const problem = () => { const now = found(); return 'problem' in now ? now.problem : ''; };
  const state = () => { const now = found(); return 'state' in now ? now.state : undefined; };
  const shown = () => { const now = found(); return 'lines' in now ? now.lines : []; };
  const values = () => Object.entries(state()?.params ?? {});
  const query = () => [...new URLSearchParams(state()?.location.search)];
  const choose = (name: string) => {
    const start = starts[name]!;
    setRoutes(start.routes);
    setTries(start.tries);
    setAddress(start.tries.at(name === names[0] ? 3 : 0)!);
  };
  const title = 'mb-1.5 text-sm font-semibold';
  const Values = (props: { name: string; list: [string, unknown][] }) => (
    <div>
      <p class={title}>{props.name}</p>
      <Show when={props.list.length} fallback={<p class="text-quiet">none</p>}>
        <dl class="grid grid-cols-[auto_1fr] gap-x-4 font-mono text-sm">
          <For each={props.list}>{([key, value]) => <><dt class="text-quiet">{key}</dt><dd class="break-all">{String(value)}</dd></>}</For>
        </dl>
      </Show>
    </div>
  );
  return (
    <div class="viewer grid w-full gap-5 text-start text-base">
      <div class="kit-panel grid md:grid-cols-2">
        <div class="grid content-start gap-3 border-line p-4 max-md:border-b sm:p-5 md:border-e">
          <div class="flex items-center justify-between gap-3">
            <label for="viewer-routes" class="text-sm font-semibold whitespace-nowrap">Your routes</label>
            <Select.Root defaultValue={names[0]} onValueChange={(name) => name && choose(String(name))}>
              <Select.Trigger aria-label="Start from" class="w-44" />
              <Select.Content><For each={names}>{(name) => <Select.Item value={name}>{name}</Select.Item>}</For></Select.Content>
            </Select.Root>
          </div>
          <textarea
            id="viewer-routes"
            class="input min-h-60 resize-y py-2.5 font-mono text-base/7 whitespace-pre"
            spellcheck="false"
            autocapitalize="off"
            aria-describedby="viewer-help"
            value={routes()}
            onInput={(event) => setRoutes(event.currentTarget.value)}
          />
          <p id="viewer-help" class="text-sm text-quiet">One path a line. Two spaces put a route inside the one above it.</p>
        </div>
        <div class="grid content-start gap-4 p-4 sm:p-5">
          <label class="grid gap-1.5 text-sm font-semibold">
            Address
            <input class="input font-mono text-base font-normal" spellcheck="false" autocapitalize="off" value={address()} onInput={(event) => setAddress(event.currentTarget.value)} />
          </label>
          <div class="flex flex-wrap gap-1.5" role="group" aria-label="Try an address">
            <For each={tries()}>{(each) => <button type="button" class="kit-chip kit-chip-sm max-w-full font-mono" aria-pressed={String(address() === each)} onClick={() => setAddress(each)}><span class="truncate">{each}</span></button>}</For>
          </div>
          <div class="grid gap-4" role="status">
            <Show when={!problem()} fallback={<p class="alert alert-danger">{problem()}</p>}>
              <div>
                <p class={title}>{shown().length ? 'These show, one inside the other' : 'No route has this address'}</p>
                <Show when={!shown().length}><p class="text-quiet">The router shows its notFound view, and a server answers 404.</p></Show>
                <ol class="grid gap-1 font-mono text-sm">
                  <For each={read(routes()).lines}>
                    {(line, at) => (
                      <li class={`rounded-row px-2.5 py-1 ${shown().includes(at()) ? 'bg-(--brand-soft) font-semibold text-(--brand-text)' : 'text-quiet'}`} style={{ 'margin-inline-start': `${line.level * 1.25}rem` }} aria-current={shown().includes(at()) ? 'true' : undefined}>
                        {line.path}
                      </li>
                    )}
                  </For>
                </ol>
              </div>
              <Values name="params" list={values()} />
              <Values name="in the query" list={query()} />
            </Show>
          </div>
        </div>
      </div>
      <details class="kit-panel group">
        <summary class="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-sm font-semibold sm:px-5">These routes as code<ChevronDownIcon class="group-open:rotate-180" /></summary>
        <pre class="overflow-x-auto border-t border-line p-4 font-mono text-sm/6 sm:px-5" tabindex="0">{write(routes())}</pre>
      </details>
    </div>
  );
};
