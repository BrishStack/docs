import { For, onCleanup, onMount, Show, signal } from '@brishstack/js';
import { pages } from './pages.js';

const first = pages[0]!.address;

export default () => {
  const [at, setAt] = signal(0);
  const [texts, setTexts] = signal(pages.map(({ text }) => text));
  const [problems, setProblems] = signal<[line: number, message: string][]>([]);
  const now = () => pages[at()]!;
  const text = () => texts()[at()]!;
  const changed = () => text() !== now().text;
  let frame!: HTMLIFrameElement;

  const send = () => frame.contentWindow!.postMessage({ guide: text() }, location.origin);
  const write = (value: string) => setTexts(texts().map((old, i) => (i === at() ? value : old)));
  let wait: ReturnType<typeof setTimeout> | undefined;
  const type = (value: string) => {
    write(value);
    clearTimeout(wait);
    wait = setTimeout(send, 150);
  };
  // Not by `src`: then Back would go through the pages in the frame.
  const load = () => {
    clearTimeout(wait);
    setProblems([]);
    frame.contentWindow!.location.replace(now().address);
  };
  const show = (i: number) => {
    if (i === at() && frame.contentWindow!.location.pathname === now().address) return;
    setAt(i);
    load();
  };
  const reset = () => {
    write(now().text);
    load();
  };
  // Also when a reader follows a link in the frame.
  const loaded = () => {
    const i = pages.findIndex(({ address }) => address === frame.contentWindow!.location.pathname);
    if (i < 0) return;
    if (i !== at()) setProblems([]);
    setAt(i);
    if (changed()) send();
  };
  onMount(() => {
    const hear = ({ data, source }: MessageEvent) => {
      if (source === frame.contentWindow && Array.isArray(data?.problems)) setProblems(data.problems);
    };
    addEventListener('message', hear);
    onCleanup(() => removeEventListener('message', hear));
  });
  onCleanup(() => clearTimeout(wait));

  return (
    <div class="w-full text-start">
      <div class="mb-3 flex flex-wrap gap-1.5" role="group" aria-label="Guide">
        <For each={pages}>{({ name }, i) => <button type="button" aria-pressed={String(at() === i())} onClick={() => show(i())} class="kit-chip">{name}</button>}</For>
      </div>
      <div class="kit-panel grid lg:grid-cols-[2fr_3fr]">
        <div class="flex h-56 min-w-0 flex-col border-line max-lg:border-b lg:h-[32rem] lg:border-e">
          <p class="flex h-12 shrink-0 items-center gap-1.5 border-b border-line px-5 text-base text-quiet">
            Write here, <span class="font-mono text-sm">docs/{now().file}</span>
            <Show when={changed()}><button type="button" class="ms-auto text-sm text-ink underline underline-offset-4" onClick={reset}>Reset</button></Show>
          </p>
          <textarea
            aria-label={`The Markdown of docs/${now().file}`}
            spellcheck="false"
            autocapitalize="off"
            autocomplete="off"
            value={text()}
            onInput={(event) => type((event.currentTarget as HTMLTextAreaElement).value)}
            class="min-h-0 w-full flex-1 resize-none bg-transparent p-5 font-mono text-sm/6 text-ink -outline-offset-2 max-sm:text-base/6"
          />
          <div role="status" class="max-h-24 shrink-0 overflow-auto font-mono text-xs/5 text-danger-text">
            <Show when={problems().length > 0}>
              <ul class="border-t border-line px-5 py-2.5"><For each={problems()}>{([line, message]) => <li>{line ? `docs/${now().file}:${line} ` : ''}{message}</li>}</For></ul>
            </Show>
          </div>
        </div>
        <div class="min-w-0">
          <p class="flex h-12 items-center gap-1.5 border-b border-line px-5 text-base text-quiet">What readers get, <span class="font-mono text-sm">{now().address.replace('/sample', '')}</span></p>
          <iframe title="The page" ref={frame} src={first} onLoad={loaded} class="h-65 w-full bg-canvas lg:h-[29rem]" />
        </div>
      </div>
    </div>
  );
};
