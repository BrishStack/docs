import { For, onCleanup, onMount, Show, signal } from '@brishstack/js';
import { ErrorBoundary, resource, Suspense } from '@brishstack/js/async';
import { store } from '@brishstack/store';

// In place of a server. It answers from the second time on.
let asked = 0;
const fetchSpecial = () =>
  new Promise<string>((done, fail) =>
    setTimeout(() => (++asked > 1 ? done('Darjeeling') : fail(new Error('No connection'))), 1000),
  );

function Special() {
  const [tea] = resource(fetchSpecial);
  return <p>Today: {tea()}</p>;
}

function Clock() {
  const [seconds, setSeconds] = signal(0);

  onMount(() => {
    const timer = setInterval(() => setSeconds(seconds() + 1), 1000);
    onCleanup(() => clearInterval(timer));
  });

  return <p>Open for {seconds()} s</p>;
}

export default () => {
  const [state, setState] = store({
    open: true,
    teas: [
      { name: 'Assam', price: 3, cups: 0 },
      { name: 'Sencha', price: 4, cups: 0 },
    ],
  });
  const [name, setName] = signal('');
  const total = () => state.teas.reduce((sum, tea) => sum + tea.price * tea.cups, 0);

  const save = (event: SubmitEvent) => {
    event.preventDefault();
    if (!name().trim()) return;
    setState('teas', (teas) => [...teas, { name: name().trim(), price: 3, cups: 0 }]);
    setName('');
  };

  return (
    <section class="card w-80 gap-3 p-5">
      <h1 class="text-xl font-semibold">Tea orders</h1>
      <ErrorBoundary
        fallback={(_, reset) => (
          <button class="btn" onClick={reset}>
            Nobody answered. Ask again
          </button>
        )}
      >
        <Suspense fallback={<p>Asking for the tea of today …</p>}>
          <Special />
        </Suspense>
      </ErrorBoundary>
      <button class="btn" onClick={() => setState('open', !state.open)}>
        {state.open ? 'Close the shop' : 'Open the shop'}
      </button>
      <Show when={state.open} fallback={<p>Closed</p>}>
        <Clock />
      </Show>
      <Show when={state.teas.length > 0} fallback={<p>All sold. Add a new tea.</p>}>
        <For each={state.teas}>
          {(tea, at) => (
            <div class="flex gap-2">
              <button class="btn flex-1" onClick={() => setState('teas', at(), 'cups', (cups) => cups + 1)}>
                {tea.name}, {tea.price} euros: {tea.cups}
              </button>
              <button
                class="btn"
                aria-label={`Take out ${tea.name}`}
                onClick={() => setState('teas', (teas) => teas.filter((_, i) => i !== at()))}
              >
                ×
              </button>
            </div>
          )}
        </For>
      </Show>
      <form class="flex gap-2" onSubmit={save}>
        <input class="input" aria-label="New tea" value={name()} onInput={(event) => setName(event.currentTarget.value)} />
        <button class="btn">Add</button>
      </form>
      <p>Together: {total()} euros</p>
    </section>
  );
};
