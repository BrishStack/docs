import { For, onCleanup, onMount, Show, signal } from '@brishstack/js';

function Clock() {
  const [seconds, setSeconds] = signal(0);

  onMount(() => {
    const timer = setInterval(() => setSeconds(seconds() + 1), 1000);
    onCleanup(() => clearInterval(timer));
  });

  return <p>Open for {seconds()} s</p>;
}

function Tea(props: { name: string; price: number; onOrder: (price: number) => void }) {
  const [cups, setCups] = signal(0);

  const order = () => {
    setCups(cups() + 1);
    props.onOrder(props.price);
  };

  return (
    <button class="btn flex-1" onClick={order}>
      {props.name}, {props.price} euros: {cups()}
    </button>
  );
}

export default () => {
  const [teas, setTeas] = signal([
    { name: 'Assam', price: 3 },
    { name: 'Sencha', price: 4 },
  ]);
  const [open, setOpen] = signal(true);
  const [name, setName] = signal('');
  const [total, setTotal] = signal(0);
  const add = (price: number) => setTotal(total() + price);

  const save = (event: SubmitEvent) => {
    event.preventDefault();
    if (!name().trim()) return;
    setTeas([...teas(), { name: name().trim(), price: 3 }]);
    setName('');
  };

  return (
    <section class="card w-80 gap-3 p-5">
      <h1 class="text-xl font-semibold">Tea orders</h1>
      <button class="btn" onClick={() => setOpen(!open())}>
        {open() ? 'Close the shop' : 'Open the shop'}
      </button>
      <Show when={open()} fallback={<p>Closed</p>}>
        <Clock />
      </Show>
      <Show when={teas().length > 0} fallback={<p>All sold. Add a new tea.</p>}>
        <For each={teas()}>
          {(tea) => (
            <div class="flex gap-2">
              <Tea name={tea.name} price={tea.price} onOrder={add} />
              <button class="btn" aria-label={`Take out ${tea.name}`} onClick={() => setTeas(teas().filter((each) => each !== tea))}>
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
