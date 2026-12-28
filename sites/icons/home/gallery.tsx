import { For, memo, Show, signal } from '@brishstack/js';
import { createIcon, type IconData, renderIcon } from '@brishstack/icons';
import * as set from '@brishstack/icons/set';
import { groups } from './groups.js';

const camel = (name: string) => name.replace(/-(\w)/g, (_, letter: string) => letter.toUpperCase());
const icons = set as unknown as Record<string, IconData>;
const get = (name: string) => {
  const key = camel(name);
  return (icons[key] ?? icons[`${key}Icon`])!;
};
const all = Object.entries(groups).flatMap(([group, names]) => names.map((name) => ({ name, group })));
/** Words that people type for something that has another name here. */
const also: Record<string, string> = {
  delete: 'trash', bin: 'trash', remove: 'trash', gear: 'settings', cog: 'settings', x: 'close', cross: 'close',
  tick: 'check', pen: 'edit', pencil: 'edit', add: 'plus', magnifier: 'search', find: 'search', email: 'mail',
  notification: 'bell', person: 'user', people: 'users', photo: 'image', picture: 'image', dark: 'moon',
  light: 'sun', basket: 'shopping', like: 'heart', favourite: 'star',
  usd: 'dollar', bdt: 'taka', eur: 'euro', gbp: 'pound', jpy: 'yen', cny: 'yen', inr: 'rupee', krw: 'won',
  rub: 'ruble', try: 'lira', chf: 'franc', thb: 'baht', php: 'peso', vnd: 'dong', lak: 'kip', khr: 'riel',
  mnt: 'tugrik', ils: 'shekel', sar: 'saudi-riyal', aed: 'dirham', uah: 'hryvnia', kzt: 'tenge', azn: 'manat',
  gel: 'lari', amd: 'dram', kgs: 'som', ngn: 'naira', ghs: 'cedi', crc: 'colon', pyg: 'guarani',
  btc: 'bitcoin', eth: 'ethereum', ltc: 'litecoin', money: 'dollar',
};
const colours = [['Ink', 'var(--color-ink)'], ['Turmeric', 'var(--brand-text)'], ['Cobalt', 'light-dark(oklch(53% .189 257), oklch(72% .14 257))'], ['Leaf', 'light-dark(oklch(53% .167 145), oklch(74% .16 145))']] as const;

/** All icons, with what can be done to them. */
export const Gallery = (props: { tall?: boolean }) => {
  const [text, setText] = signal('');
  const [group, setGroup] = signal('All');
  const [fill, setFill] = signal(false);
  const [size, setSize] = signal(28);
  const [line, setLine] = signal(1.75);
  const [colour, setColour] = signal(0);
  const [chosen, setChosen] = signal('umbrella');
  const [copied, setCopied] = signal('');
  const variant = () => (fill() ? 'fill' : 'stroke') as 'fill' | 'stroke';
  const found = memo(() => {
    const words = text().toLowerCase().trim().split(/[\s-]+/).filter(Boolean);
    return all.filter(({ name, group: of }) => (group() === 'All' || of === group()) && words.every((word) => `${name} ${of.toLowerCase()}`.includes(word) || (also[word] && name.includes(also[word]!))));
  });
  const pascal = () => { const name = camel(chosen()); return name[0]!.toUpperCase() + name.slice(1); };
  const ways = [
    ['JSX', () => `<${pascal()}Icon${fill() ? ' variant="fill"' : ''} />`],
    ['HTML', () => `<bs-icon name="${chosen()}"${fill() ? ' variant="fill"' : ''}></bs-icon>`],
    ['SVG', () => renderIcon(get(chosen()), { variant: variant(), size: size(), ...(fill() ? {} : { strokeWidth: line() }) })],
  ] as const;
  const copy = async (name: string, what: string) => {
    try { await navigator.clipboard.writeText(what); setCopied(`${name} of ${chosen()} copied`); } catch { setCopied('The browser did not allow copying'); }
  };
  return (
    <div class="w-full text-start" style={`--size:${size()}px;--line:${fill() ? 'revert-layer' : line()};--tint:${colours[colour()]![1]}`}>
      <div class="overflow-hidden rounded-panel border border-(--brand-line) bg-surface">
        <div class="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-line p-3 sm:p-4">
          <input type="search" aria-label="Search the icons" placeholder={`Search ${all.length} icons`} class="input h-11 min-w-0 flex-1 basis-56 px-4 text-base" value={text()} onInput={(event) => setText((event.currentTarget as HTMLInputElement).value)} />
          <div class="flex gap-1" role="group" aria-label="Style">
            <For each={['Stroke', 'Fill']}>{(name, at) => <button type="button" class="btn btn-ghost min-h-11 aria-pressed:bg-soft aria-pressed:font-semibold" aria-pressed={String(fill() === (at() === 1))} onClick={() => setFill(at() === 1)}>{name}</button>}</For>
          </div>
          <label class="flex items-center gap-2.5 text-base">Size<input type="range" min="16" max="48" step="2" value={size()} onInput={(event) => setSize(Number((event.currentTarget as HTMLInputElement).value))} class="h-8 w-24 accent-ink" /></label>
          <label class={`flex items-center gap-2.5 text-base ${fill() ? 'opacity-50' : ''}`}>Line<input type="range" min="1" max="2.5" step=".25" disabled={fill()} value={line()} onInput={(event) => setLine(Number((event.currentTarget as HTMLInputElement).value))} class="h-8 w-24 accent-ink" /></label>
          <div class="flex gap-1" role="group" aria-label="Colour">
            <For each={colours}>{([name, value], at) => <button type="button" aria-label={name} aria-pressed={String(colour() === at())} onClick={() => setColour(at())} class="size-8 cursor-pointer rounded-full border-4 border-surface aria-pressed:outline-2 aria-pressed:outline-ink" style={`background:${value}`} />}</For>
          </div>
        </div>
        <div class="grid lg:grid-cols-[1fr_19rem]">
          <div class="min-w-0">
            <div class="flex gap-1.5 overflow-x-auto p-3 sm:px-4" role="group" aria-label="Kind">
              <For each={['All', ...Object.keys(groups)]}>{(name) => <button type="button" class="min-h-9 cursor-pointer rounded-full border border-line px-3.5 text-sm whitespace-nowrap aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-canvas" aria-pressed={String(group() === name)} onClick={() => setGroup(name)}>{name}</button>}</For>
            </div>
            <div class={`overflow-y-auto px-2 pb-3 sm:px-3 ${props.tall ? 'h-[min(44rem,75vh)]' : 'h-80'}`} tabindex="0" role="group" aria-label="Icons">
              <ul class="grid grid-cols-[repeat(auto-fill,minmax(4rem,1fr))] text-(--tint) [&_svg]:size-(--size) [&_svg]:[stroke-width:var(--line)]">
                <For each={found()}>
                  {({ name }) => (
                    <li><button type="button" title={name} aria-label={name} aria-pressed={String(chosen() === name)} onClick={() => { setChosen(name); setCopied(''); }} class="grid h-16 w-full cursor-pointer place-items-center rounded-row hover:bg-soft aria-pressed:bg-(--brand-soft) aria-pressed:outline-2 aria-pressed:-outline-offset-2 aria-pressed:outline-ink">{createIcon(get(name), { variant: variant() })}</button></li>
                  )}
                </For>
              </ul>
              <Show when={!found().length}><p class="px-3 py-8 text-base text-quiet">No icon for “{text()}”. Try what it shows, such as “bag”, or what it does, such as “send”.</p></Show>
            </div>
          </div>
          <div class="flex flex-col gap-4 border-line p-4 max-lg:border-t lg:border-s sm:p-5">
            <div class="flex items-end justify-between gap-3 text-(--tint) [&_svg]:size-24">
              <div>{createIcon(get(chosen()), { variant: variant(), ...(fill() ? {} : { strokeWidth: line() }) })}</div>
              <div class="flex items-end gap-3 [&_svg]:size-auto"><For each={[16, 20, 24]}>{(each) => <span class="grid justify-items-center gap-1 text-sm text-quiet"><span class="text-(--tint)">{createIcon(get(chosen()), { variant: variant(), size: each, ...(fill() ? {} : { strokeWidth: line() }) })}</span>{each}</span>}</For></div>
            </div>
            <p class="text-lg font-semibold">{chosen()}</p>
            <div class="grid gap-2">
              <For each={ways}>
                {([name, make]) => (
                  <button type="button" onClick={() => copy(name, make())} class="grid cursor-pointer grid-cols-[1fr_auto] items-center gap-x-3 rounded-control border border-line px-3 py-2 text-start hover:border-ink">
                    <span class="truncate font-mono text-sm">{make()}</span><span class="text-sm text-quiet">Copy {name}</span>
                  </button>
                )}
              </For>
            </div>
            <p role="status" class="min-h-6 text-base text-quiet">{copied() || `${found().length} of ${all.length} shown`}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default () => <Gallery />;
