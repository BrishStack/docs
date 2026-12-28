import { For, memo, Show, signal } from '@brishstack/js';
import { type Group, type Look, readClasses, type Rule, topics } from '../tools/classes.ts';

const { groups, styles } = readClasses();
const all = groups.reduce((sum, { rules }) => sum + rules.length, 0);
/** So many of a group are shown at first. */
const FIRST = 12;
const BLOCK = 'width:14px;height:14px;border-radius:3px;background-color:var(--color-lagoon-500);';

/** What a class sets, short. */
const value = ({ css }: Rule) => {
  const values = css.split('\n').map((line) => line.replace(/^[^:]*: |;$/g, '').replaceAll(/var\(--bs[^)]*\) ?/g, '').trim());
  return values.findLast(Boolean) ?? '';
};

/** A class at work. Its styles stand on the element itself, so they cannot meet those of the page. */
function Sample({ look, css }: { look: Look; css: () => string }) {
  const [moved, setMoved] = signal(false);
  const { on, box = '', kid = '', kids = 3 } = look;
  if (on === 'text')
    return <p style={`${box}${css()}`}>{Array.from({ length: kids === 3 && !box.includes('12px') ? 1 : kids }, () => 'Brishti').join(' ')}</p>;
  if (on === 'move')
    return (
      <div class="grid size-full items-center px-3" onPointerEnter={() => setMoved(!moved())} onClick={() => setMoved(!moved())}>
        <div style={`${BLOCK}width:22px;height:22px;transition:translate .3s;${css()};translate:${moved() ? 'calc(var(--way, 84px) - 22px)' : '0'}`} />
      </div>
    );
  const middle = Math.floor(kids / 2);
  const gets = (at: number) => (on === 'kid' && at === middle) || (on === 'between' && at < kids - 1);
  return (
    <div style={`${box}${on === 'box' ? css() : ''}`}>
      {Array.from({ length: kids }, (_, at) => (
        <div style={`${BLOCK}${on === 'kid' && at !== middle ? 'opacity:.45;' : ''}${on !== 'kid' || at === middle ? kid : kid.includes('position') ? '' : 'height:auto;min-height:10px;'}${gets(at) ? css() : ''}`} />
      ))}
    </div>
  );
}

export default () => {
  const asked = new URLSearchParams(location.search);
  const [text, setText] = signal(asked.get('find') ?? '');
  const [topic, setTopic] = signal('');
  const [whole, setWhole] = signal<Group[]>([]);
  const [open, setOpen] = signal<{ group: Group; rule: Rule } | undefined>(undefined);
  const [copied, setCopied] = signal(false);
  let window_: HTMLDialogElement | undefined;

  const found = memo(() => {
    const words = text().toLowerCase().split(/\s+/).filter(Boolean);
    return groups
      .filter((group) => !topic() || group.topic === topic())
      .map((group) => {
        const about = `${group.topic} ${group.title}`.toLowerCase();
        const rules = words.length ? group.rules.filter(({ name, css }) => words.every((word) => name.includes(word) || css.includes(word) || about.includes(word))) : group.rules;
        return { group, rules };
      })
      .filter(({ rules }) => rules.length);
  });
  const count = memo(() => found().reduce((sum, { rules }) => sum + rules.length, 0));
  const find = (value: string) => {
    setText(value);
    // So that a search can be sent to somebody.
    history.replaceState(null, '', `${location.pathname}${value ? `?find=${encodeURIComponent(value)}` : ''}`);
  };
  const show = (group: Group, rule: Rule) => {
    setCopied(false);
    setOpen({ group, rule });
    if (!window_?.open) window_?.showModal();
  };
  const copy = async (name: string) => {
    await navigator.clipboard.writeText(name);
    setCopied(true);
  };

  return (
    <div class="finder w-full">
      <style>{styles}</style>
      <input class="input h-14 w-full px-5 text-lg" type="search" aria-label="Find a class" placeholder={'rounded, or “border-radius”, or “shadow”'} value={text()} onInput={(event) => find((event.currentTarget as HTMLInputElement).value)} />
      <div class="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Topic">
        <For each={['', ...topics]}>
          {(name) => (
            <button type="button" aria-pressed={String(topic() === name)} onClick={() => setTopic(name)} class="min-h-9 cursor-pointer rounded-full border border-line px-3.5 text-sm hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-canvas">{name || 'All'}</button>
          )}
        </For>
      </div>
      <p role="status" class="mt-4 text-sm text-quiet">
        {count() === all ? `${all.toLocaleString('en')} classes in ${groups.length} groups` : count() ? `${count().toLocaleString('en')} ${count() === 1 ? 'class' : 'classes'}` : 'Nothing found. Try the CSS property, such as “margin”.'}
      </p>
      <For each={found()}>
        {({ group, rules }) => {
          const isWhole = () => whole().includes(group);
          const shown = () => (isWhole() ? rules : rules.slice(0, FIRST));
          return (
            <section class="group-of-classes mt-9">
              <h2 class="flex items-baseline gap-3 text-xl font-semibold">{group.title}<small class="text-sm font-normal text-quiet">{group.topic}</small></h2>
              <ul class={group.look ? 'mt-3 grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] gap-2' : 'mt-2 grid gap-x-6 sm:grid-cols-2'}>
                <For each={shown()}>
                  {(rule) => (
                    <li>
                      {group.look ? (
                        <button type="button" class="tile" aria-haspopup="dialog" onClick={() => show(group, rule)}>
                          <span class="stage" aria-hidden="true"><Sample look={group.look} css={() => rule.css} /></span>
                          <span class="block px-1 pt-1.5 font-mono text-[.8125rem]/5 wrap-anywhere">{rule.name}</span>
                        </button>
                      ) : (
                        <button type="button" class="line" aria-haspopup="dialog" onClick={() => show(group, rule)}>
                          <b>{rule.name}</b>
                          <span>{value(rule)}</span>
                        </button>
                      )}
                    </li>
                  )}
                </For>
              </ul>
              <Show when={!isWhole() && rules.length > FIRST}>
                <button type="button" class="btn btn-outline btn-sm mt-3" onClick={() => setWhole([...whole(), group])}>{`All ${rules.length}`}<span class="sr-only">{` of ${group.title}`}</span></button>
              </Show>
            </section>
          );
        }}
      </For>
      <dialog ref={(element: HTMLDialogElement) => { window_ = element; }} class="looking" aria-label="A class" onClick={(event) => { if (event.target === window_) window_?.close(); }}>
        <Show when={open()}>
          {(now) => (
            <div class="grid gap-5 p-5 sm:p-7">
              <header class="flex items-start justify-between gap-4">
                <div>
                  <p class="text-sm text-quiet">{`${now().group.topic}: ${now().group.title}`}</p>
                  <h2 class="font-mono text-2xl font-semibold wrap-anywhere">{now().rule.name}</h2>
                </div>
                <div class="flex gap-2">
                  <button type="button" class="btn btn-primary" onClick={() => copy(now().rule.name)}>{copied() ? 'Copied' : 'Copy'}</button>
                  <button type="button" class="btn btn-outline" onClick={() => window_?.close()}>Close</button>
                </div>
              </header>
              <Show when={now().group.look}>
                {(look) => <div class="stage large" aria-hidden="true"><Sample look={look()} css={() => now().rule.css} /></div>}
              </Show>
              <pre tabindex="0" aria-label="Its CSS" class="overflow-x-auto rounded-lg bg-soft px-4 py-3 font-mono text-sm/6">{`.${now().rule.name.replace(/[^\w-]/g, '\\$&')} {\n${now().rule.css.replace(/^/gm, '  ')}\n}`}</pre>
              <Show when={now().group.rules.length > 1}>
                <div class="flex max-h-40 flex-wrap gap-1.5 overflow-y-auto p-1" role="group" aria-label="Others of this group">
                  <For each={now().group.rules}>
                    {(rule) => (
                      <button type="button" aria-pressed={String(now().rule === rule)} onClick={() => show(now().group, rule)} class="min-h-8 cursor-pointer rounded-full border border-line px-3 font-mono text-[.8125rem] hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-canvas">{rule.name}</button>
                    )}
                  </For>
                </div>
              </Show>
            </div>
          )}
        </Show>
      </dialog>
    </div>
  );
};
