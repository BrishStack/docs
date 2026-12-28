import { For, onMount, signal } from '@brishstack/js';
import { Select } from '@brishstack/primitives/select';

const looks = [
  { name: 'Quiet', trigger: 'flex h-11 w-60 cursor-pointer items-center justify-between rounded-control border border-edge bg-surface px-4 text-lg', list: 'z-10 min-w-(--anchor-width) rounded-panel border border-line bg-surface p-1.5 text-lg shadow-lg', item: 'cursor-pointer rounded-row px-3 py-2 outline-none focus:bg-soft data-[state=checked]:font-semibold', box: 'bg-surface' },
  { name: 'Loud', trigger: 'flex h-14 w-64 -rotate-1 cursor-pointer items-center justify-between border-4 border-black bg-turmeric-300 px-4 text-xl font-bold text-black shadow-[6px_6px_0_#000]', list: 'z-10 min-w-(--anchor-width) border-4 border-black bg-white text-xl font-bold text-black shadow-[6px_6px_0_#000]', item: 'cursor-pointer px-4 py-2.5 outline-none focus:bg-orchid-300 data-[state=checked]:underline data-[state=checked]:decoration-4', box: 'bg-orchid-200' },
  { name: 'Terminal', trigger: 'flex h-10 w-60 cursor-pointer items-center justify-between border-b border-leaf-400 bg-transparent font-mono text-base text-leaf-300 outline-leaf-300', list: 'z-10 min-w-(--anchor-width) border border-leaf-400 bg-black font-mono text-base text-leaf-300', item: 'cursor-pointer px-3 py-1 outline-none focus:bg-leaf-300 focus:text-black', box: 'bg-black' },
] as const;
const sizes = ['Small', 'Medium', 'Large'];

export default () => {
  const [look, setLook] = signal(0);
  const [size, setSize] = signal('Medium');
  const [log, setLog] = signal<{ id: number; key: string; focus: string }[]>([]);
  let count = 0;
  let last = '';
  let pressed = '';

  // What the markup says at this moment. A screen reader makes its words from the same names, roles and states.
  const read = () => {
    const at = document.activeElement as HTMLElement | null;
    if (!at?.closest('[data-looks]')) return;
    const option = at.getAttribute('role') === 'option';
    const all = option ? [...at.parentElement!.querySelectorAll('[role=option]')] : [];
    const words = option
      ? `${at.textContent}, option, ${all.indexOf(at) + 1} of ${all.length}${at.getAttribute('aria-selected') === 'true' ? ', selected' : ''}`
      : `Cup size, ${at.querySelector('span')?.textContent}, ${at.getAttribute('role') ?? 'button'}, ${at.getAttribute('aria-expanded') === 'true' ? 'expanded' : 'collapsed'}`;
    if (words === last) return;
    last = words;
    setLog([{ id: count++, key: pressed || 'Pointer', focus: words }, ...log()].slice(0, 5));
  };
  onMount(() => {
    const key = (event: KeyboardEvent) => { pressed = event.key === ' ' ? 'Space' : event.key.replace('Arrow', ''); setTimeout(read, 60); };
    const press = () => { pressed = ''; setTimeout(read, 60); };
    document.addEventListener('keydown', key, true);
    document.addEventListener('click', press, true);
    return () => { document.removeEventListener('keydown', key, true); document.removeEventListener('click', press, true); };
  });

  return (
    <div class="w-full text-start">
      <div class="grid overflow-hidden rounded-panel border border-(--brand-line) bg-surface lg:grid-cols-2">
        <div class={`grid min-h-96 grid-rows-[auto_1fr] transition-colors ${looks[look()]!.box}`}>
          <div class="flex gap-1 p-3" role="group" aria-label="Look">
            <For each={looks}>{({ name }, i) => <button type="button" aria-pressed={String(look() === i())} onClick={() => setLook(i())} class="min-h-10 cursor-pointer rounded-control border border-line bg-canvas px-4 text-base text-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-canvas">{name}</button>}</For>
          </div>
          <div class="grid justify-items-center pt-16" data-looks="">
            <Select.Root value={size()} onValueChange={setSize} offset={8}>
              <Select.Trigger aria-label="Cup size" class={looks[look()]!.trigger}>
                <Select.Value /><span aria-hidden="true">▾</span>
              </Select.Trigger>
              <Select.Content class={looks[look()]!.list} data-looks="">
                <For each={sizes}>{(each) => <Select.Item value={each} class={looks[look()]!.item}>{each}</Select.Item>}</For>
              </Select.Content>
            </Select.Root>
          </div>
        </div>
        <div class="border-line p-5 max-lg:border-t lg:border-s sm:p-6">
          <p class="text-lg font-semibold">Open it with the keyboard</p>
          <p class="mt-1 text-base text-quiet">Tab to the field. Then Space, arrows, a letter, Enter or Escape.</p>
          <table class="mt-5 w-full text-start text-base">
            <thead><tr class="text-quiet"><th scope="col" class="w-24 pb-2 text-start font-normal">Key</th><th scope="col" class="pb-2 text-start font-normal">What a screen reader gets to know</th></tr></thead>
            <tbody>
              <For each={log()} fallback={<tr><td class="border-t border-line py-2.5"><kbd class="kbd">Tab</kbd></td><td class="border-t border-line py-2.5 text-quiet">Cup size, Medium, combobox, collapsed</td></tr>}>
                {(line) => <tr><td class="border-t border-line py-2.5"><kbd class="kbd">{line.key}</kbd></td><td class="border-t border-line py-2.5">{line.focus}</td></tr>}
              </For>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
