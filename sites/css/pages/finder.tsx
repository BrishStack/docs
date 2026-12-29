import { effect, For, memo, Show, signal } from '@brishstack/js';
import { type Group, type Look, readClasses, type Rule, topics } from '../tools/classes.ts';

const { groups, styles } = readClasses();
const all = groups.reduce((sum, { rules }) => sum + rules.length, 0);
/** So many of a group are shown at first. */
const FIRST = 12;
const BLOCK = 'width:14px;height:14px;border-radius:3px;background-color:var(--color-lagoon-500);';

/** Sizes of a page, such as `w-lg`, do not fit in a small box. They are drawn at a fifth. */
const isFar = (css: string) => /var\(--container|\dd?[lsv]?v[wh]\b|65ch/.test(css);

let drawings = 0;
/** A piece of a page, with the class on the part that it is for. */
function Drawing({ html, css, moved }: { html: string; css: () => string; moved: () => boolean }) {
  const place = (root: HTMLElement) => {
    for (const part of root.querySelectorAll<HTMLElement>('[data-scroll]')) {
      const far = Number(part.dataset.scroll);
      part.scrollTo({ top: part.dataset.way ? 0 : far, left: part.dataset.way || part.scrollWidth > part.clientWidth ? far : 0 });
    }
  };
  const show = (root: HTMLElement) => {
    // An SVG mask is found by its id.
    root.innerHTML = html.replaceAll('ID', `drawing-${++drawings}`);
    for (const canvas of root.querySelectorAll('canvas')) {
      const { width, height } = canvas;
      const brush = canvas.getContext('2d')!;
      const colours = brush.createLinearGradient(0, 0, width, height);
      for (const [at, colour] of ['#f4b23c', '#d9468f', '#5b4fc7'].entries()) colours.addColorStop(at / 2, colour);
      brush.fillStyle = colours;
      brush.fillRect(0, 0, width, height);
      brush.fillStyle = '#fff';
      brush.arc(width / 2, height / 2, height / 4, 0, 7);
      brush.fill();
    }
    const parts = [...root.querySelectorAll<HTMLElement>('[data-on]')].map((part) => [part, part.getAttribute('style') ?? ''] as const);
    effect(() => {
      const [now, isMoved] = [css(), moved()];
      for (const [part, own] of parts) {
        const { on, play = '' } = part.dataset;
        part.style.cssText = `${own}${on ? now.replace(/^[\w-]+/, on) : now}${isMoved ? play : ''}`;
        // Chromium does not draw again when only this changes.
        if (part.tagName === 'mask') part.after(...(part.nextSibling ? [part.nextSibling] : []));
        if (part.dataset.go !== undefined) part.scrollTo({ top: isMoved ? part.scrollHeight : 0 });
      }
      // It has no size before it stands in the page.
      requestAnimationFrame(() => place(root));
    });
  };
  return <div ref={show} class="size-full" />;
}

/** A class at work. Its styles stand on the element itself, so they cannot meet those of the page. */
function Sample({ look, css, moved }: { look: Look; css: () => string; moved: () => boolean }) {
  const { on, box = '', kid = '', kids = 3 } = look;
  if (on === 'drawn') return <Drawing html={look.html ?? ''} css={css} moved={moved} />;
  if (on === 'text')
    return <p style={`${box}${css()}`}>{Array.from({ length: kids === 3 && !box.includes('12px') ? 1 : kids }, () => 'Brishti').join(' ')}</p>;
  if (on === 'move')
    return (
      <div class="grid size-full items-center px-3">
        <div style={`${BLOCK}width:22px;height:22px;transition:translate .3s;${css()};translate:${moved() ? 'calc(var(--way, 84px) - 22px)' : '0'}`} />
      </div>
    );
  const middle = Math.floor(kids / 2);
  const gets = (at: number) => (on === 'kid' && at === middle) || (on === 'between' && at < kids - 1);
  return (
    <div style={`${box}${on === 'box' ? css() : /^margin[^:]*: auto/m.test(css()) ? 'min-width:96px;min-height:64px;' : ''}`}>
      {Array.from({ length: kids }, (_, at) => (
        <div style={`${BLOCK}${on === 'kid' && at !== middle ? 'opacity:.45;' : ''}${on !== 'kid' || at === middle ? kid : kid.includes('position') ? '' : 'height:auto;min-height:10px;'}${gets(at) ? `${isFar(css()) ? '--z:.2;' : ''}${css()}` : ''}`} />
      ))}
    </div>
  );
}

function Tile({ group, rule, onOpen }: { group: Group; rule: Rule; onOpen: () => void }) {
  const [moved, setMoved] = signal(false);
  return (
    <button type="button" class="tile" aria-haspopup="dialog" onPointerEnter={() => setMoved(!moved())} onClick={onOpen}>
      <span class="stage" aria-hidden="true" inert={group.look.on === 'drawn'}><Sample look={group.look} css={() => rule.css} moved={moved} /></span>
      <span class="block px-1 pt-1.5 font-mono text-[.8125rem]/5 wrap-anywhere">{rule.name}</span>
    </button>
  );
}

/** The large picture, which can be used, with what to try in it. */
function Large({ look, css }: { look: Look; css: () => string }) {
  const [moved, setMoved] = signal(false);
  return (
    <div class="min-w-0">
      <div class={`stage large ${look.on === 'drawn' ? 'drawn' : ''}`} aria-hidden={look.on === 'drawn' ? undefined : 'true'}><Sample look={look} css={css} moved={moved} /></div>
      {(look.tip || look.play || look.kid?.includes('--z')) && (
        <div class="mt-2 flex items-center gap-3 text-sm text-quiet">
          {look.play && <button type="button" class="btn btn-outline btn-sm" onClick={() => setMoved(!moved())}>Move it</button>}
          <p>{look.tip ?? (look.kid?.includes('--z') && isFar(css()) ? 'Drawn at a fifth of its size.' : '')}</p>
        </div>
      )}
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
          {(name) => <button type="button" aria-pressed={String(topic() === name)} onClick={() => setTopic(name)} class="kit-chip kit-chip-sm">{name || 'All'}</button>}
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
              <ul class="mt-3 grid grid-cols-[repeat(auto-fill,minmax(7.5rem,1fr))] gap-2">
                <For each={shown()}>
                  {(rule) => <li><Tile group={group} rule={rule} onOpen={() => show(group, rule)} /></li>}
                </For>
              </ul>
              <Show when={!isWhole() && rules.length > FIRST}>
                <button type="button" class="btn btn-outline btn-sm mt-3" onClick={() => setWhole([...whole(), group])}>{`All ${rules.length}`}<span class="sr-only">{` of ${group.title}`}</span></button>
              </Show>
            </section>
          );
        }}
      </For>
      <dialog ref={(element: HTMLDialogElement) => { window_ = element; }} class="looking kit-glass-dialog" aria-label="A class" onClick={(event) => { if (event.target === window_) window_?.close(); }}>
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
              {/* Each group has a picture of its own, so it is made anew when the group changes. */}
              <For each={[now().group]}>{({ look }) => <Large look={look} css={() => now().rule.css} />}</For>
              <pre tabindex="0" aria-label="Its CSS" class="overflow-x-auto rounded-lg bg-soft px-4 py-3 font-mono text-sm/6">{`.${now().rule.name.replace(/[^\w-]/g, '\\$&')} {\n${now().rule.css.replace(/^/gm, '  ')}\n}`}</pre>
              <Show when={now().group.rules.length > 1}>
                <div class="flex max-h-40 flex-wrap gap-1.5 overflow-y-auto p-1" role="group" aria-label="Others of this group">
                  <For each={now().group.rules}>
                    {(rule) => <button type="button" aria-pressed={String(now().rule === rule)} onClick={() => show(now().group, rule)} class="kit-chip kit-chip-sm font-mono">{rule.name}</button>}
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
