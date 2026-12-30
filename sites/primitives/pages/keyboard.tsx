import { type Component, For, onMount, Show, signal } from '@brishstack/js';
import { Select } from '@brishstack/ui/select';
import { type Shown, shown } from '../tools/shown/index.ts';
import { nameOf, roleOf, speak, statesOf } from '../tools/speak.ts';

interface Told {
  name: string;
  role: string;
  states: string[];
  /** In a Combobox: what the field points at. */
  marked: string;
}
interface Press {
  key: string;
  did: string[];
}

const start = shown.findIndex(({ page }) => page === 'select');
const NAMES: Record<string, string> = { ' ': 'Space', ArrowDown: '↓', ArrowUp: '↑', ArrowLeft: '←', ArrowRight: '→' };
const WATCHED = ['aria-expanded', 'aria-selected', 'aria-checked', 'aria-pressed', 'aria-valuenow', 'aria-current', 'aria-invalid', 'data-state', 'data-highlighted'];
const title = 'text-sm font-semibold';

export default () => {
  let stage: HTMLElement | undefined;
  const [at, setAt] = signal<Shown>(shown[start]!);
  const [example, setExample] = signal<Component[]>([]);
  const [told, setTold] = signal<Told | undefined>(undefined);
  const [presses, setPresses] = signal<Press[]>([]);

  let wanted: Shown | undefined;
  const choose = async (next: Shown) => {
    wanted = next;
    const { default: Example } = await next.load();
    // Another one may be chosen by now.
    if (wanted !== next) return;
    setAt(next);
    setTold(undefined);
    setPresses([]);
    setExample([Example]);
  };
  /** In the example, or in what it has opened at the end of the page. */
  const isShown = (node: EventTarget | null): node is Element =>
    node instanceof Element && (!!stage?.contains(node) || !!node.closest('[data-bs-portal]:not(:has([data-view-control]))'));
  const look = () => {
    const active = document.activeElement;
    if (!isShown(active)) return setTold(undefined);
    const id = active.getAttribute('aria-activedescendant');
    const marked = id && document.getElementById(id);
    setTold({ name: nameOf(active), role: roleOf(active), states: statesOf(active), marked: marked ? speak(marked) : '' });
  };

  onMount(() => {
    void choose(at());
    let changes: MutationRecord[] = [];
    const observer = new MutationObserver((records) => {
      changes.push(...records);
      look();
    });
    observer.observe(document.body, { subtree: true, attributes: true, attributeOldValue: true, attributeFilter: WATCHED });
    const onKey = (event: KeyboardEvent) => {
      if (!isShown(event.target) || ['Shift', 'Control', 'Alt', 'Meta'].includes(event.key)) return;
      const before = document.activeElement;
      changes = [];
      const key = `${event.shiftKey && event.key.length > 1 ? 'Shift + ' : ''}${NAMES[event.key] ?? event.key}`;
      // The part has done its work by then, and movement has begun.
      setTimeout(() => {
        const did: string[] = [];
        const now = document.activeElement;
        if (now !== before) did.push(isShown(now) ? `focus on ${[nameOf(now), roleOf(now)].filter(Boolean).join(', ')}` : 'focus leaves the component');
        const seen = new Set<string>();
        for (const { target, attributeName, oldValue } of [...changes].reverse()) {
          const element = target as Element;
          const value = element.getAttribute(attributeName!);
          if (!isShown(element) || value === oldValue || !element.isConnected) continue;
          const line = `${attributeName}${value === null ? ' is gone' : value ? `="${value}"` : ''} on ${roleOf(element) || element.localName}`;
          seen.add(line);
        }
        // What is read out comes first, then what is for the styles.
        did.push(...[...seen].sort((a, b) => Number(a.startsWith('data-')) - Number(b.startsWith('data-'))).slice(0, 4));
        setPresses((all) => [{ key, did }, ...all].slice(0, 4));
        look();
      }, 60);
    };
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('focusin', look);
    document.addEventListener('focusout', look);
    return () => {
      observer.disconnect();
      document.removeEventListener('keydown', onKey, true);
      document.removeEventListener('focusin', look);
      document.removeEventListener('focusout', look);
    };
  });

  return (
    <div class="viewer grid w-full gap-5 text-start text-base">
      <div class="kit-panel grid md:grid-cols-2">
        <div class="grid grid-rows-[auto_1fr] border-line max-md:border-b md:border-e">
          <div class="flex items-center justify-between gap-3 border-b border-line p-4 sm:px-5">
            <span class={title} id="view-of">Component</span>
            <Select.Root value={at().page} onValueChange={(page) => { const next = shown.find((each) => each.page === page); if (next) void choose(next); }}>
              <Select.Trigger aria-labelledby="view-of" class="w-48" />
              <Select.Content data-view-control=""><For each={shown}>{({ name, page }) => <Select.Item value={page}>{name}</Select.Item>}</For></Select.Content>
            </Select.Root>
          </div>
          <div ref={(element: HTMLElement) => { stage = element; }} class="view-stage grid min-h-80 place-items-center overflow-x-auto p-4 sm:p-5">
            <For each={example()}>{(Example) => <Example />}</For>
          </div>
        </div>
        <div class="grid content-start gap-5 p-4 sm:p-5">
          <section class="grid gap-2" aria-label="What a screen reader is told">
            <p class={title}>The focus is on</p>
            <Show when={told()} fallback={<p class="text-quiet">nothing here yet. Press Tab, or click the component.</p>}>
              <dl class="view-told grid grid-cols-[auto_1fr] gap-x-4 gap-y-1">
                <dt class="text-quiet">Name</dt><dd class="font-semibold wrap-anywhere">{told()?.name || 'none'}</dd>
                <dt class="text-quiet">Role</dt><dd>{told()?.role || 'none'}</dd>
                <dt class="text-quiet">State</dt><dd class="wrap-anywhere">{told()?.states.join(', ') || 'none'}</dd>
                <Show when={told()?.marked}><dt class="text-quiet">Points at</dt><dd class="wrap-anywhere">{told()?.marked}</dd></Show>
              </dl>
            </Show>
          </section>
          <section class="grid gap-2" aria-label="What your keys did">
            <p class={title}>Your keys</p>
            <Show when={presses().length} fallback={<p class="text-quiet">Each key shows here with what it changed.</p>}>
              <ol class="view-keys grid gap-2">
                <For each={presses()}>
                  {({ key, did }) => (
                    <li class="flex items-start gap-3">
                      <kbd class="min-w-10 shrink-0 rounded-row border border-line bg-soft px-2 py-0.5 text-center font-mono text-sm whitespace-nowrap">{key}</kbd>
                      <span class="grid text-sm/6 wrap-anywhere"><For each={did.length ? did : ['changes nothing']}>{(line) => <span>{line}</span>}</For></span>
                    </li>
                  )}
                </For>
              </ol>
            </Show>
          </section>
        </div>
      </div>
      <section class="kit-panel overflow-hidden" aria-label="Its keys">
        <p class={`${title} border-b border-line px-4 py-3 sm:px-5`}>The keys of {at().name}</p>
        <dl class="view-list grid gap-x-6 gap-y-2 p-4 sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:px-5">
          <For each={at().keys}>{([key, does]) => <><dt class="font-semibold max-sm:mt-1">{key}</dt><dd class="text-quiet">{does}</dd></>}</For>
        </dl>
      </section>
    </div>
  );
};
