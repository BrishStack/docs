import { effect, onCleanup, onMount, Show, signal } from '@brishstack/js';
import { Splitter } from '@brishstack/ui/splitter';
import { Portal, render } from '@brishstack/web';
import { CodeField } from '../../../playground/field.jsx';
import { keep, read } from '../../../playground/kept.js';
import { createRunner, type Problem, wasStuck } from '../../../playground/run.js';
import { left, progress, save, show } from '../tutorial/progress.js';
import type { Answer } from './checks.js';

/** Each file is the finished code of its step, and the start of the next one. */
const files = Object.values(import.meta.glob<string>('../tutorial/steps/*.tsx', { query: '?raw', import: 'default', eager: true }));
/** The code did not come to an end the last time. It waits for a change once, so that the page does not freeze again. */
let stuck = wasStuck;
const STUCK = 'This code did not come to an end the last time, perhaps because of a loop. Change it, or press Reset.';

/** Whether the window is that wide. */
function wide(rem: number) {
  const query = matchMedia(`(width >= ${rem}rem)`);
  const [is, setIs] = signal(query.matches);
  const change = () => setIs(query.matches);
  query.addEventListener('change', change);
  onCleanup(() => query.removeEventListener('change', change));
  return is;
}

/**
 * How two parts share their space, in percent. Neither gets smaller than what it needs, in pixels, also when the
 * window does. It is remembered in this browser.
 */
function share(name: string, first: number, needs: () => [first: number, second: number], length: () => number) {
  const [wanted, setWanted] = signal(Number(read(name)) || first);
  const min = () => Math.min(50, (needs()[0] / (length() || 1000)) * 100);
  const max = () => Math.max(50, 100 - (needs()[1] / (length() || 1000)) * 100);
  return {
    min,
    max,
    size: () => Math.min(max(), Math.max(min(), wanted())),
    set: (next: number) => {
      setWanted(next);
      keep(name, String(next));
    },
  };
}

function Lesson() {
  const step = Number(/tutorial\/(\d+)/.exec(location.pathname)?.[1] ?? 1);
  const start = files[step - 1]!;
  const solution = files[step]!;
  const [code, setCode] = signal(progress().code[step] ?? start);
  const [mine, setMine] = signal<string | undefined>(undefined);
  const [problem, setProblem] = signal<Problem | undefined>(undefined);
  const [loading, setLoading] = signal(true);
  const [answer, setAnswer] = signal<Answer | undefined>(undefined);
  const [checking, setChecking] = signal(false);
  let place!: HTMLDivElement;
  let trial!: HTMLDivElement;
  let endCheck = () => {};
  let field!: HTMLTextAreaElement;
  let panes!: HTMLDivElement;
  const main = document.querySelector('main')!;
  /** The text stands beside the code, and the result beside both. */
  const beside = wide(64);
  const inRow = wide(80);
  const [whole, setWhole] = signal(0);
  const [work, setWork] = signal(0);
  const text = share('tutorial-text', 28, () => [280, inRow() ? 660 : 420], whole);
  const row = share('tutorial-row', 60, () => [320, 300], work);
  const column = share('tutorial-column', 60, () => [140, 140], work);
  const split = () => (inRow() ? row : column);
  /** The answer was shown in this step. */
  let helped = code() === solution && progress().steps[step] !== 'done';
  let runner: ReturnType<typeof createRunner> | undefined;
  let wait: ReturnType<typeof setTimeout> | undefined;

  const write = (next: string, ms = 0) => {
    setCode(next);
    if (next === start) delete progress().code[step];
    else progress().code[step] = next;
    save();
    endCheck();
    setAnswer(undefined);
    clearTimeout(wait);
    wait = setTimeout(() => runner?.run(next), ms);
  };
  const type = (next: string) => {
    setMine(undefined);
    write(next, 300);
  };
  const showMe = () => {
    const back = mine();
    setMine(back === undefined ? code() : undefined);
    helped = true;
    write(back ?? solution);
  };
  const reset = () => {
    setMine(undefined);
    write(start);
    field.focus();
  };

  const root = document.documentElement;
  const dark = matchMedia('(prefers-color-scheme: dark)');
  const mode = () => (root.dataset.theme === 'dark' || (root.dataset.theme !== 'light' && dark.matches) ? 'dark' : 'light');
  /** Tries the app anew, in a frame above the result, so that what the reader did there stays. */
  const check = () => {
    endCheck();
    setAnswer(undefined);
    setChecking(true);
    const checked = code();
    const end = (found: Answer) => {
      endCheck();
      if (found.ok && progress().steps[step] !== 'done') {
        progress().steps[step] = checked === solution && helped ? 'seen' : 'done';
        save();
      }
      setAnswer(found);
    };
    const tester = createRunner(trial, mode, {
      shown: () => tester.ask({ check: step }),
      said: ({ checked: found }) => found && end(found as Answer),
      failed: ({ text, line }) =>
        end({
          ok: false,
          text: line ? `There is a mistake in line ${line}.` : `Your app stopped: ${text}`,
          hint: line ? text : step === 12 && text === 'No connection' ? 'Put an ErrorBoundary around the Suspense: it catches this.' : undefined,
        }),
    });
    const late = setTimeout(() => end({ ok: false, text: 'Your app did not answer in time.', hint: 'Press Check my work once more.' }), 20_000);
    endCheck = () => {
      endCheck = () => {};
      clearTimeout(late);
      tester.stop();
      setChecking(false);
    };
    void tester.run(checked);
  };
  const next = () => document.querySelector<HTMLAnchorElement>('main a[rel=next]')?.href;

  effect(() => main.style.setProperty('--tut-text', `${text.size()}%`));

  onMount(() => {
    show();
    const measure = () => {
      setWhole(main.clientWidth);
      setWork(inRow() ? panes.clientWidth : panes.clientHeight);
    };
    const sizes = new ResizeObserver(measure);
    sizes.observe(main);
    sizes.observe(panes);
    onCleanup(() => sizes.disconnect());
    const change = () => runner?.mode();
    const watcher = new MutationObserver(change);
    onCleanup(() => {
      clearTimeout(wait);
      endCheck();
      runner?.stop();
      watcher.disconnect();
      dark.removeEventListener('change', change);
    });
    watcher.observe(root, { attributeFilter: ['data-theme'] });
    dark.addEventListener('change', change);
    runner = createRunner(place, mode, {
      shown: () => {
        setLoading(false);
        setProblem(undefined);
      },
      failed: (wrong) => {
        setLoading(false);
        setProblem(wrong);
      },
    });
    if (stuck) {
      setLoading(false);
      setProblem({ text: STUCK });
    } else void runner.run(code());
    stuck = false;
  });

  return (
    <div class="lesson flex h-full w-full flex-col overflow-hidden bg-surface text-start">
      <div class="flex min-h-12 shrink-0 flex-wrap items-center gap-2 border-b border-line px-4 py-1.5">
        <span class="font-mono text-sm text-quiet">src/app.tsx</span>
        <button type="button" class="btn btn-sm btn-outline ms-auto" disabled={code() === start} onClick={reset}>
          Reset
        </button>
        <button type="button" class="btn btn-sm btn-outline" disabled={mine() === undefined && code() === solution} onClick={showMe}>
          {mine() === undefined ? 'Show me' : 'Back to my code'}
        </button>
      </div>
      <Show when={beside()}>
        <Portal mount={main}>
          {/* Lies over the page. Only its bar can be touched, and the page takes its share for the text. */}
          <Splitter.Root size={text.size()} min={text.min()} max={text.max()} onSizeChange={text.set} class="tut-split pointer-events-none rounded-none border-0">
            <Splitter.Panel aria-hidden="true" />
            <Splitter.Handle aria-label="Width of the text" aria-controls="tut-text" class="pointer-events-auto border-x border-line" />
            <Splitter.Panel aria-hidden="true" />
          </Splitter.Root>
        </Portal>
      </Show>
      <Splitter.Root
        ref={(el: HTMLElement) => (panes = el as HTMLDivElement)}
        size={split().size()}
        min={split().min()}
        max={split().max()}
        onSizeChange={(size) => split().set(size)}
        orientation={inRow() ? 'horizontal' : 'vertical'}
        class="min-h-0 flex-1 rounded-none border-0"
      >
        <Splitter.Panel class="flex flex-col" style="overflow:hidden">
          <div class="min-h-0 flex-1">
            <CodeField value={code()} wrong={problem()?.line} onChange={type} describedBy="lesson-hint" ref={(el) => (field = el)} />
          </div>
          <p id="lesson-hint" class="sr-only">
            Esc, then Tab leaves the code
          </p>
          <div role="status" data-problem class="shrink-0 font-mono text-xs/5 text-danger-text">
            <Show when={problem()}>
              {(wrong) => (
                <p class="m-0 border-t border-line px-4 py-2">
                  {wrong().line ? `Line ${wrong().line}: ` : ''}
                  {wrong().text}
                </p>
              )}
            </Show>
          </div>
        </Splitter.Panel>
        <Splitter.Handle aria-label="Size of the code" class="border-line aria-[orientation=horizontal]:border-y aria-[orientation=vertical]:border-x" />
        <Splitter.Panel class="flex flex-col" style="overflow:hidden">
          <p class="m-0 flex min-h-9 shrink-0 items-center border-b border-line px-4 text-sm text-quiet">
            {checking() ? 'Result: the page tries your app' : loading() ? 'Result: loading …' : 'Result'}
          </p>
          <div class="relative min-h-0 flex-1 bg-canvas">
            <div ref={place} class="absolute inset-0" />
            <div ref={trial} inert class={`absolute inset-0 bg-canvas ${checking() ? '' : 'hidden'}`} />
          </div>
        </Splitter.Panel>
      </Splitter.Root>
      <div class="flex min-h-19 shrink-0 flex-wrap items-center gap-x-4 gap-y-2 border-t border-line bg-canvas px-4 py-2.5">
        <button type="button" class="btn btn-primary shrink-0" aria-disabled={checking() ? 'true' : undefined} onClick={() => !checking() && check()}>
          Check my work
        </button>
        <div role="status" data-answer class="min-w-0 flex-1 basis-56 max-sm:basis-full text-[.9375rem]/snug">
          <Show when={answer()} fallback={<p class="m-0 text-quiet">{checking() ? 'Trying your app …' : 'Finished? The page tries your app, and tells you.'}</p>}>
            {(found) => (
              <>
                <p class={`m-0 font-semibold ${found().ok ? 'text-success-text' : 'text-ink'}`}>
                  {found().ok ? '✓ Correct! ' : 'Not yet: '}
                  <span class="font-normal text-ink">{found().text}</span>
                </p>
                <Show when={found().hint}>{(hint) => <p class="m-0 text-quiet">Hint: {hint()}</p>}</Show>
                <Show when={found().ok && progress().steps[step] === 'seen'}>
                  <p class="m-0 text-quiet">This was the answer of the page, so the step is marked as seen. Press Reset to write it yourself.</p>
                </Show>
                <Show when={found().ok && !next()}>
                  <p class="m-0 text-quiet">
                    {left().length ? `Still open: step ${left().join(', ')}.` : 'All 12 steps done. You built a whole app!'}
                  </p>
                </Show>
              </>
            )}
          </Show>
        </div>
        <Show when={answer()?.ok}>
          <a class="btn btn-primary shrink-0" href={next() ?? '/docs/start/'}>
            {next() ? 'Next step →' : 'Start your own project →'}
          </a>
        </Show>
      </div>
    </div>
  );
}

/** Draws the code of the step that is open, and gives what takes it away again. */
export const mount = (box: HTMLElement) => render(() => <Lesson />, box);
