import { signal } from '@brishstack/js';
import { colors } from '@brishstack/css/colors';

const jobs = [
  ['Page', ['canvas', 'surface', 'soft', 'line', 'edge', 'quiet', 'ink', 'ring']],
  ['Signals', ['primary', 'danger', 'success', 'warning', 'info']],
  ['Text on them', ['on-primary', 'on-danger', 'on-success', 'on-warning', 'on-info']],
  ['Text in their colour', ['primary-text', 'danger-text', 'success-text', 'warning-text', 'info-text']],
  ['Quiet fills', ['danger-soft', 'success-soft', 'warning-soft', 'info-soft']],
] as const;
const all = colors.map(([name, value]) => ({ name: name.slice('--color-'.length), value }));
const families = [...Map.groupBy(all.filter(({ name }) => /-\d+$/.test(name)), ({ name }) => name.replace(/-\d+$/, ''))];
const ways = { 'bg-': 'Background', 'text-': 'Text', 'border-': 'Border', 'var(': 'In your CSS' } as const;

export default () => {
  const [way, setWay] = signal<keyof typeof ways>('bg-');
  const [said, setSaid] = signal('Choose a colour to copy its name.');
  const text = (name: string) => (way() === 'var(' ? `var(--color-${name})` : `${way()}${name}`);
  const copy = async (name: string) => {
    const words = text(name);
    try {
      await navigator.clipboard.writeText(words);
      setSaid(`Copied: ${words}`);
    } catch {
      setSaid(words);
    }
  };
  const Swatch = (props: { name: string; class: string }) => (
    <button type="button" aria-label={text(props.name)} title={text(props.name)} onClick={() => copy(props.name)} style={`background: var(--color-${props.name})`} class={`cursor-pointer rounded-md rounded-ee-none border border-ink/15 hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 motion-safe:transition ${props.class}`} />
  );

  return (
    <div class="colours grid w-full gap-6">
      <style>{`.colours { ${all.map(({ name, value }) => `--color-${name}: ${value};`).join(' ')} }`}</style>
      <div class="sticky top-16 z-10 grid gap-3 border-b border-line bg-canvas py-3">
        <div class="flex flex-wrap gap-1.5" role="group" aria-label="Copy as">
          {(Object.keys(ways) as (keyof typeof ways)[]).map((each) => (
            <button type="button" class="kit-chip kit-chip-sm" aria-pressed={String(way() === each)} onClick={() => setWay(each)}>
              {ways[each]}
            </button>
          ))}
        </div>
        <p role="status" class="truncate font-mono text-sm">{said()}</p>
      </div>
      {jobs.map(([title, names]) => (
        <section class="grid gap-2" aria-label={title}>
          <p class="text-sm font-semibold">{title}</p>
          <ul class="grid grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-3 text-sm">
            {names.map((name) => (
              <li class="flex min-w-0 items-center gap-2">
                <Swatch name={name} class="size-8 shrink-0" />
                <span class="min-w-0 wrap-anywhere">{name}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section class="grid gap-3" aria-label="All steps">
        <p class="text-sm font-semibold">Fifteen colours and five greys, from 50 to 950</p>
        {families.map(([family, steps]) => (
          <div class="grid items-center gap-1.5 sm:grid-cols-[6rem_1fr]">
            <span class="text-sm">{family}</span>
            <div class="grid grid-cols-11 gap-1">
              {steps.map(({ name }) => (
                <Swatch name={name} class="h-9 min-w-0" />
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};
