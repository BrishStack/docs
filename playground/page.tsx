import { AlertTriangleIcon, CheckIcon, PlayIcon, ShareIcon, UndoIcon } from '@brishstack/icons/jsx';
import { For, onMount, type Renderable, Show, signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { SegmentedControl } from '@brishstack/ui/segmented-control';
import { Select } from '@brishstack/ui/select';
import { Splitter } from '@brishstack/ui/splitter';
import { createToaster, Toaster } from '@brishstack/ui/toast';
import { render } from '@brishstack/web';
import { examples } from './examples.js';
import { CodeField } from './field.js';
import { keep, read } from './kept.js';
import { fromHash, hasCode, toHash } from './link.js';
import { createRunner, type Problem, wasStuck } from './run.js';
import './app.css';

const FIRST = 'counter';
const toaster = createToaster();
const linked = hasCode(location.hash);
/** Code from a link is somebody else's, unless a guide of this site led here. A page that is loaded again keeps its referrer. */
const isOurs =
  document.referrer.startsWith(`${location.origin}/`) &&
  (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type === 'navigate';
// Always reset to the default example on reload (clear any previously persisted draft).
if (!linked) {
  keep('code');
  keep('unread');
}
/** In-memory copy of the visitor's edits for this session only (resets on reload). */
let ownCode: string | null = null;
/** The visitor's own code, among the examples. Without a name, the code came with a link. */
const OWN = 'own';

const [code, setCode] = signal(linked ? '' : examples[FIRST]!.code);
const [example, setExample] = signal(linked ? '' : FIRST);
const [problem, setProblem] = signal<Problem | undefined>(undefined);
const [busy, setBusy] = signal(true);
/** Why the code does not run by itself. */
const [waits, setWaits] = signal<'link' | 'stuck' | ''>(
  linked && !isOurs ? 'link' : wasStuck ? 'stuck' : '',
);
const [side, setSide] = signal('code');
const [hasOwn, setHasOwn] = signal(false);

const reasons = {
  link: { status: 'This code came with a link. It has not run yet.', text: 'Somebody shared this code with you. Have a look at it, then run it.' },
  stuck: { status: 'It has not run yet.', text: 'This code did not come to an end the last time, perhaps because of a loop. Have a look at it, then run it.' },
};

const root = document.documentElement;
const dark = matchMedia('(prefers-color-scheme: dark)');
/** The button at the top of the site sets it. */
const mode = () => (root.dataset.theme === 'device' ? (dark.matches ? 'dark' : 'light') : (root.dataset.theme ?? 'light'));

let field!: HTMLTextAreaElement;
let place!: HTMLElement;
let runner: ReturnType<typeof createRunner>;
let timer: ReturnType<typeof setTimeout> | undefined;

/** A link to this code runs when the page is loaded again. */
const allow = () => keep('ran', code());

function run(): void {
  clearTimeout(timer);
  setBusy(true);
  allow();
  runner.run(code());
}
/** The address has the code that came with it, which is not the code of the page any more. */
function put(next: string): void {
  setCode(next);
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
}
/** Only kept in memory for the current session so switching examples preserves edits, while reload resets. */
function change(next: string): void {
  put(next);
  ownCode = next;
  keep('unread', waits() === 'link' ? '1' : undefined);
  setHasOwn(true);
  if (!example()) setExample(OWN);
  if (waits()) return;
  allow();
  clearTimeout(timer);
  timer = setTimeout(run, 300);
}
function start(): void {
  setWaits('');
  if (example() === OWN) keep('unread');
  run();
}
function choose(key: string): void {
  clearTimeout(timer);
  setExample(key);
  put(examples[key]?.code ?? ownCode ?? '');
  if (key === OWN && read('unread')) setWaits('link');
  else start();
}
async function openLink(): Promise<void> {
  try {
    const found = await fromHash(location.hash);
    setExample('');
    setCode(found);
    if (waits() === 'link' && found === read('ran')) setWaits(wasStuck ? 'stuck' : '');
    if (!waits()) run();
  } catch {
    toaster.add({ title: 'This link has no code in it', variant: 'danger' });
    setExample(hasOwn() ? OWN : FIRST);
    put(ownCode ?? examples[FIRST]!.code);
    setWaits(hasOwn() && read('unread') ? 'link' : wasStuck ? 'stuck' : '');
    if (!waits()) run();
  }
}
async function share(): Promise<void> {
  history.replaceState(null, '', await toHash(code()));
  try {
    await navigator.clipboard.writeText(location.href);
    toaster.add({ title: 'Link copied', description: 'The code is in the link itself. Nothing is sent to us.', variant: 'success' });
  } catch {
    toaster.add({ title: 'The link is in the address bar', description: 'This browser does not let us copy it for you.', variant: 'info' });
  }
}
function goTo(line: number): void {
  const at = code().split('\n').slice(0, line - 1).reduce((sum, each) => sum + each.length + 1, 0);
  setSide('code');
  field.focus();
  field.setSelectionRange(at, at);
}

function Tools(): Renderable {
  const isChanged = () => example() in examples && examples[example()]!.code !== code();
  let tools!: HTMLElement;
  return (
    <div
      ref={(el: HTMLElement) => {
        tools = el;
      }}
      class="flex flex-wrap items-center gap-2 border-b border-line px-4.5 py-2.5 lg:px-7"
    >
      <h1 class="sr-only">Playground</h1>
      <Select.Root value={example()} onValueChange={choose}>
        <Select.Trigger aria-label="Example" class="w-44 max-md:flex-1">
          <span class="flex-1 truncate">{examples[example()]?.name ?? (example() ? 'Your own code' : 'Code from a link')}</span>
        </Select.Trigger>
        <Select.Content>
          <Show when={hasOwn()}>
            <Select.Item value={OWN}>Your own code</Select.Item>
          </Show>
          <For each={Object.entries(examples)}>{([key, { name }]) => <Select.Item value={key}>{name}</Select.Item>}</For>
        </Select.Content>
      </Select.Root>
      <Show when={isChanged()}>
        <Button
          variant="ghost"
          onClick={() => {
            choose(example());
            // This button goes away.
            tools.querySelector<HTMLElement>('[role=combobox]')?.focus();
          }}
        >
          <UndoIcon /> <span class="max-sm:sr-only">Start over</span>
        </Button>
      </Show>
      <SegmentedControl.Root aria-label="Show" value={side()} onValueChange={setSide} class="order-last w-full md:hidden">
        <SegmentedControl.Item value="code" class="flex-1">Code</SegmentedControl.Item>
        <SegmentedControl.Item value="result" class="flex-1">Result</SegmentedControl.Item>
      </SegmentedControl.Root>
      <Button onClick={share} class="md:ms-auto">
        <ShareIcon /> <span class="max-sm:sr-only">Copy link</span>
      </Button>
    </div>
  );
}

const STATUS = 'playground-status';
const HINT = 'playground-hint';
/** The line below the code: what is wrong with it, or that all is well. */
function Status(): Renderable {
  const quiet = () => {
    const why = waits();
    return why ? reasons[why].status : busy() ? 'Starting' : 'Runs as you type';
  };
  return (
    <div class="flex min-h-12.5 items-center gap-2.5 border-t border-line px-4 py-2 text-sm">
      <div id={STATUS} role="status" class="flex min-w-0 flex-1 items-center gap-2.5">
        <Show
          when={problem()}
          fallback={
            <>
              <CheckIcon class={`size-4.5 shrink-0 text-quiet ${busy() || waits() ? 'hidden' : ''}`} />
              <span class="text-quiet">{quiet()}</span>
            </>
          }
        >
          {(now) => (
            <>
              <AlertTriangleIcon class="size-4.5 shrink-0 text-danger-text" />
              <span class="min-w-0 wrap-anywhere">{now().text}</span>
            </>
          )}
        </Show>
      </div>
      <span id={HINT} class={`text-quiet max-sm:sr-only ${problem()?.line ? 'sr-only' : ''}`}>
        Esc, then Tab leaves the code
      </span>
      <Show when={problem()?.line}>
        {(line) => (
          <Button size="sm" onClick={() => goTo(line())}>
            Line {line()}
          </Button>
        )}
      </Show>
    </div>
  );
}

function Page(): Renderable {
  onMount(() => {
    runner = createRunner(place, mode, {
      shown() {
        setProblem(undefined);
        setBusy(false);
      },
      failed(next) {
        setProblem(next);
        setBusy(false);
        // On a phone there is nothing else to see.
        if (!place.childElementCount) setSide('code');
      },
    });
    new MutationObserver(runner.mode).observe(root, { attributeFilter: ['data-theme'] });
    dark.addEventListener('change', runner.mode);
    // Another link in the same tab, from wherever.
    addEventListener('hashchange', () => {
      if (!hasCode(location.hash)) return;
      clearTimeout(timer);
      setWaits('link');
      setProblem(undefined);
      openLink();
    });
    if (linked) openLink();
    else if (!waits()) run();
  });
  return (
    <div class="flex h-full flex-col bg-canvas text-ink">
      <Tools />
      <Splitter.Root
        defaultSize={50}
        min={25}
        max={75}
        data-side={side()}
        class="group min-h-0 flex-1 rounded-none border-0"
      >
        <Splitter.Panel class="flex flex-col overflow-hidden max-md:group-data-[side=code]:basis-full! max-md:group-data-[side=result]:hidden">
          <div class="min-h-0 flex-1">
            <CodeField
              ref={(el) => {
                field = el;
              }}
              value={code()}
              wrong={problem()?.line}
              onChange={change}
              describedBy={`${STATUS} ${HINT}`}
            />
          </div>
          <Status />
        </Splitter.Panel>
        <Splitter.Handle aria-label="Width of the code" class="max-md:hidden" />
        <Splitter.Panel class="relative overflow-hidden max-md:group-data-[side=code]:hidden max-md:group-data-[side=result]:basis-full!">
          <div
            ref={(el: HTMLElement) => {
              place = el;
            }}
            tabindex={-1}
            role="group"
            aria-label="Result"
            class="absolute inset-0 outline-none"
          />
          <Show when={waits() || undefined}>
            {(why) => (
              <div class="absolute inset-0 grid place-content-center justify-items-center gap-4 bg-soft p-6 text-center">
                <p class="max-w-xs text-sm text-quiet">{reasons[why()].text}</p>
                <Button
                  variant="primary"
                  onClick={() => {
                    start();
                    // This button goes away.
                    place.focus();
                  }}
                >
                  <PlayIcon /> Run
                </Button>
              </div>
            )}
          </Show>
        </Splitter.Panel>
      </Splitter.Root>
      <Toaster toaster={toaster} />
    </div>
  );
}

let disposePage: (() => void) | undefined;

function mountPlayground(): void {
  const target = document.getElementById('playground');
  if (!target) return;
  disposePage?.();
  target.textContent = '';
  disposePage = render(() => <Page />, target);
}

function disposePlayground(): void {
  clearTimeout(timer);
  disposePage?.();
  disposePage = undefined;
}

const navHooks = ((globalThis as { __pressNav?: { mount?: () => void; dispose?: () => void }[] }).__pressNav ??= []);
navHooks.push({ mount: mountPlayground, dispose: disposePlayground });
mountPlayground();
