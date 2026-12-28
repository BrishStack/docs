import { For, memo, onMount, signal } from '@brishstack/js';

const names = ['Assam', 'Darjeeling', 'Sylhet green', 'Earl Grey', 'White peony', 'Rooibos', 'Oolong', 'Mint'];
const make = (name: string, start: number) => {
  const [price, setPrice] = signal(start);
  return { name, price, setPrice };
};
const jobs = [
  ['Change one price', 'teas()[3].setPrice(17);'],
  ['Change every price', 'for (const tea of teas()) tea.setPrice(next());'],
  ['Sort by price', 'setTeas(teas().toSorted((a, b) => a.price() - b.price()));'],
  ['Add a tea', "setTeas([...teas(), make('Sencha', 15)]);"],
] as const;
const VIEW = `<For each={teas()}>
  {(tea) => (
    <li>{tea.name}
      <b>€{tea.price()}</b></li>
  )}
</For>
<p>Together €{total()}</p>`;
const plural = (count: number, one: string) => `${count} ${one}${count === 1 ? '' : 's'}`;

export default () => {
  const [teas, setTeas] = signal(names.map((name, at) => make(name, 12 + ((at * 5) % 9))));
  const total = memo(() => teas().reduce((sum, tea) => sum + tea.price(), 0));
  const [last, setLast] = signal(0);
  const [said, setSaid] = signal('Press a button. What the browser writes lights up.');
  let board!: HTMLDivElement;
  let more = 0;

  onMount(() => {
    const watcher = new MutationObserver((changes) => {
      const texts = new Set<Element>();
      const rows = new Set<Element>();
      for (const { type, target, addedNodes } of changes) {
        if (type === 'characterData') texts.add(target.parentElement!);
        for (const node of addedNodes) if (node instanceof Element) rows.add(node); else texts.add(target as Element);
      }
      const colour = getComputedStyle(board).getPropertyValue('--lit');
      const lasts = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 1600;
      for (const each of [...texts, ...rows]) each.animate([{ background: colour, color: '#fff' }, { background: colour, color: '#fff', offset: 0.5 }, {}], lasts);
      const all = document.createTreeWalker(board, NodeFilter.SHOW_TEXT);
      let count = 0;
      while (all.nextNode()) count++;
      const did = [rows.size && plural(rows.size, 'row') + ' put in place', texts.size && plural(texts.size, 'text') + ' written'].filter(Boolean);
      setSaid(`${did.join(', ')}. The other ${count - texts.size} texts were not touched.`);
    });
    watcher.observe(board, { subtree: true, childList: true, characterData: true });
    return () => watcher.disconnect();
  });

  const run = (job: number) => {
    setLast(job);
    const next = (old: number) => { const price = 10 + Math.floor(Math.random() * 12); return price === old ? price + 1 : price; };
    if (job === 0) { const tea = teas()[Math.floor(Math.random() * teas().length)]!; tea.setPrice(next(tea.price())); }
    if (job === 1) for (const tea of teas()) tea.setPrice(next(tea.price()));
    if (job === 2) setTeas(teas().toSorted((a, b) => a.price() - b.price()));
    if (job === 3) setTeas([...(teas().length > 11 ? teas().slice(0, 8) : teas()), make(['Sencha', 'Matcha', 'Chai', 'Lemon balm'][more++ % 4]!, 15)]);
  };

  return (
    <div class="grid w-full overflow-hidden rounded-panel border border-(--brand-line) bg-surface lg:grid-cols-[1fr_24rem]" style="--lit:var(--brand)">
      <div class="p-4 sm:p-6">
        <div class="flex flex-wrap gap-2">
          <For each={jobs}>{([name], at) => <button type="button" class={`btn min-h-10 ${at() ? 'btn-outline' : 'btn-primary'}`} onClick={() => run(at())}>{name}</button>}</For>
        </div>
        <div ref={board} class="mt-5 min-h-72">
          <ul class="grid gap-x-10 sm:grid-cols-2">
            <For each={teas()}>
              {(tea) => <li class="flex justify-between border-b border-line px-1.5 py-2 text-lg"><span>{tea.name}</span><b class="rounded-sm px-1.5 tabular-nums">€{tea.price()}</b></li>}
            </For>
          </ul>
          <p class="flex justify-between px-1.5 pt-4 text-lg font-semibold"><span>Together</span><b class="rounded-sm px-1.5 tabular-nums">€{total()}</b></p>
        </div>
        <p role="status" class="mt-2 min-h-12 text-base text-quiet sm:min-h-6">{said()}</p>
      </div>
      <div class="border-line bg-soft p-5 font-mono text-sm/6 max-lg:border-t lg:border-s">
        <p class="mb-1 font-sans text-quiet">The page</p>
        <pre class="overflow-x-auto" tabindex="0" aria-label="The code of the page">{VIEW}</pre>
        <p class="mt-5 mb-1 font-sans text-quiet">What the button does</p>
        <pre class="whitespace-pre-wrap">{jobs[last()]![1]}</pre>
      </div>
    </div>
  );
};
