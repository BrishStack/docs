import { compile } from '@brishstack/css';
import { getCompletions } from '@brishstack/css/tooling';
import { For, memo, Show, signal } from '@brishstack/js';

const all = getCompletions('', 99_999).map(({ label }) => label);
const css = compile('@import "@brishstack/css";', { candidates: all }).css;
/** The first rule of each class: what stands between its braces, on one line. */
const does = new Map<string, string>();
for (const [, name, body] of css.matchAll(/^ {2,4}(?::is\()?\.((?:\\.|[\w-])+)[^{\n]*\{\n([^}]*)\}/gm))
  if (!does.has(name!.replace(/\\/g, ''))) does.set(name!.replace(/\\/g, ''), body!.trim().replace(/\s*\n\s*/g, ' '));
const names = all.filter((name) => does.has(name)).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
const topics = [
  ['Layout', /^(?:flex|grid|block|inline|hidden|float|clear|absolute|relative|fixed|sticky|static|inset|top|bottom|start|end|z|order|col|row|basis|grow|shrink|items|justify|content|self|place|gap|columns|aspect|overflow|object|isolate|box|table|contents)(?:-|$)/],
  ['Space and size', /^-?(?:p|m|px|py|pt|pb|ps|pe|pl|pr|mx|my|mt|mb|ms|me|ml|mr|w|h|size|min|max|space)-/],
  ['Text', /^(?:text|font|leading|tracking|align|list|decoration|underline|italic|not-italic|uppercase|lowercase|capitalize|normal-case|truncate|whitespace|break|hyphens|line-clamp|indent|wrap)(?:-|$)/],
  ['Colour', /^(?:bg|fill|stroke|accent|caret|from|via|to|ring|outline)-/],
  ['Borders', /^(?:border|rounded|divide|ring|outline)(?:-|$)/],
  ['Effects', /^(?:shadow|opacity|blur|backdrop|drop|brightness|contrast|grayscale|hue|invert|saturate|sepia|mix|mask|filter)(?:-|$)/],
  ['Movement', /^-?(?:transition|duration|ease|delay|animate|scale|rotate|translate|skew|transform|origin|perspective)(?:-|$)/],
] as const;
const SHOWN = 80;

export default () => {
  const [text, setText] = signal('');
  const [topic, setTopic] = signal(-1);
  const [open, setOpen] = signal('p-4');
  const found = memo(() => {
    const words = text().toLowerCase().split(/\s+/).filter(Boolean);
    const inTopic = topics[topic()]?.[1];
    return names.filter((name) => (!inTopic || inTopic.test(name)) && words.every((word) => name.includes(word) || does.get(name)!.includes(word)));
  });
  return (
    <div class="w-full">
      <input class="input h-12 w-full px-4 text-base" type="search" aria-label="Find a class" placeholder="rounded, or border-radius" value={text()} onInput={(event) => setText((event.currentTarget as HTMLInputElement).value)} />
      <div class="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Topic">
        <For each={['All', ...topics.map(([name]) => name)]}>
          {(name, at) => (
            <button type="button" aria-pressed={String(topic() === at() - 1)} onClick={() => setTopic(at() - 1)} class="min-h-8 cursor-pointer rounded-full border border-line px-3 text-sm aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-canvas">{name}</button>
          )}
        </For>
      </div>
      <p role="status" class="mt-4 text-sm text-quiet">{found().length} classes{found().length > SHOWN ? `, the first ${SHOWN} are shown` : ''}</p>
      <ul class="mt-2 max-h-136 overflow-y-auto border-y border-line" tabindex="0" aria-label="Classes">
        <For each={found().slice(0, SHOWN)}>
          {(name) => (
            <li class="border-b border-line last:border-0">
              <button type="button" aria-expanded={String(open() === name)} onClick={() => setOpen(open() === name ? '' : name)} class="grid w-full cursor-pointer gap-x-4 px-2 py-2 text-start text-sm hover:bg-soft sm:grid-cols-[13rem_1fr]">
                <b class="font-mono font-medium">{name}</b>
                <span class="truncate font-mono text-quiet">{does.get(name)}</span>
              </button>
              <Show when={open() === name}>
                <pre class="overflow-x-auto bg-soft px-4 py-3 font-mono text-sm">{`.${name} {\n  ${does.get(name)!.replaceAll('; ', ';\n  ')}\n}`}</pre>
              </Show>
            </li>
          )}
        </For>
      </ul>
    </div>
  );
};
