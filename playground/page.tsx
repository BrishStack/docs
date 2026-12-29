import { AlertTriangleIcon, CheckIcon, PlayIcon, ShareIcon, UndoIcon } from '@brishstack/icons/jsx';
import { For, onMount, type Renderable, Show, signal } from '@brishstack/js';
import { Button } from '@brishstack/ui/button';
import { SegmentedControl } from '@brishstack/ui/segmented-control';
import { Select } from '@brishstack/ui/select';
import { Splitter } from '@brishstack/ui/splitter';
import { createToaster, Toaster } from '@brishstack/ui/toast';
import { render } from '@brishstack/web';
import { examples, toBangla } from './examples.js';
import { CodeField } from './field.js';
import { keep, read } from './kept.js';
import { fromHash, hasCode, toHash } from './link.js';
import { createRunner, type Problem, wasStuck } from './run.js';
import './app.css';

const FIRST = 'counter';
const root = document.documentElement;
const [language, setLanguage] = signal(root.lang);
const t = (english: string, bangla: string) => (language() === 'bn' ? bangla : english);
/** An example in the language of the page. */
const nameOf = (key: string) => examples[key] && t(examples[key].name, toBangla(examples[key].name));
const codeOf = (key: string) => examples[key] && t(examples[key].code, toBangla(examples[key].code));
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

const [code, setCode] = signal(linked ? '' : codeOf(FIRST)!);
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
  link: {
    status: () => t('This code came with a link. It has not run yet.', 'Code-টা একটা link থেকে এসেছে। এখনো run হয়নি।'),
    text: () => t('Somebody shared this code with you. Have a look at it, then run it.', 'কেউ আপনাকে এই code-টা পাঠিয়েছে। আগে একবার দেখে নিন, তারপর run করুন।'),
  },
  stuck: {
    status: () => t('It has not run yet.', 'এখনো run হয়নি।'),
    text: () =>
      t(
        'This code did not come to an end the last time, perhaps because of a loop. Have a look at it, then run it.',
        'গতবার এই code আর থামছিল না, হয়তো কোনো loop-এ আটকে গিয়েছিল। একবার দেখে নিন, তারপর run করুন।',
      ),
  },
};
/** What the playground itself says. The words of the compiler and of the code stay as they are. */
const told = (text: string) => {
  if (text.startsWith('The playground could not be loaded.')) return t(text, 'Playground load হয়নি। Internet আছে তো? Code-এ কিছু একটা বদলালেই আবার try করবে।');
  if (text.startsWith('Export what to show:')) return t(text, text.replace('Export what to show:', 'কী দেখাবে সেটা export করুন:').replace('Hello', 'হ্যালো'));
  if (text === 'Something was thrown without a message') return t(text, 'Error হয়েছে, কিন্তু কোনো error message নেই');
  return text;
};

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
/** Another language of the site: an example that nobody changed comes in that one. */
function follow(): boolean {
  if (root.lang === language()) return false;
  const isExample = example() in examples && code() === codeOf(example());
  setLanguage(root.lang);
  if (isExample) put(codeOf(example())!);
  return isExample;
}
function start(): void {
  setWaits('');
  if (example() === OWN) keep('unread');
  run();
}
function choose(key: string): void {
  clearTimeout(timer);
  setExample(key);
  put(codeOf(key) ?? ownCode ?? '');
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
    toaster.add({ title: t('This link has no code in it', 'এই link-এ কোনো code নেই'), variant: 'danger' });
    setExample(hasOwn() ? OWN : FIRST);
    put(ownCode ?? codeOf(FIRST)!);
    setWaits(hasOwn() && read('unread') ? 'link' : wasStuck ? 'stuck' : '');
    if (!waits()) run();
  }
}
async function share(): Promise<void> {
  history.replaceState(null, '', await toHash(code()));
  try {
    await navigator.clipboard.writeText(location.href);
    toaster.add({ title: t('Link copied', 'Link copy হয়েছে'), description: t('The code is in the link itself. Nothing is sent to us.', 'Code-টা link-এর ভেতরেই আছে, আমাদের কাছে কিছুই আসে না।'), variant: 'success' });
  } catch {
    toaster.add({ title: t('The link is in the address bar', 'Link-টা address bar-এ আছে'), description: t('This browser does not let us copy it for you.', 'এই browser copy করতে দেয় না, ওখান থেকে নিয়ে নিন।'), variant: 'info' });
  }
}
function goTo(line: number): void {
  const at = code().split('\n').slice(0, line - 1).reduce((sum, each) => sum + each.length + 1, 0);
  setSide('code');
  field.focus();
  field.setSelectionRange(at, at);
}

function Tools(): Renderable {
  const isChanged = () => example() in examples && codeOf(example()) !== code();
  let tools!: HTMLElement;
  return (
    <div
      ref={(el: HTMLElement) => {
        tools = el;
      }}
      class="flex flex-wrap items-center gap-2 border-b border-line px-4.5 py-2.5 lg:px-7"
    >
      <h1 class="sr-only">{t('Playground', 'Playground')}</h1>
      <Select.Root value={example()} onValueChange={choose}>
        <Select.Trigger aria-label={t('Example', 'উদাহরণ')} class="w-44 max-md:flex-1">
          <span class="flex-1 truncate">{nameOf(example()) ?? (example() ? t('Your own code', 'আপনার নিজের code') : t('Code from a link', 'Link থেকে আসা code'))}</span>
        </Select.Trigger>
        <Select.Content>
          <Show when={hasOwn()}>
            <Select.Item value={OWN}>{t('Your own code', 'আপনার নিজের code')}</Select.Item>
          </Show>
          <For each={Object.keys(examples)}>{(key) => <Select.Item value={key}>{nameOf(key)}</Select.Item>}</For>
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
          <UndoIcon /> <span class="max-sm:sr-only">{t('Start over', 'Reset করুন')}</span>
        </Button>
      </Show>
      <SegmentedControl.Root aria-label={t('Show', 'কী দেখবেন')} value={side()} onValueChange={setSide} class="order-last w-full md:hidden">
        <SegmentedControl.Item value="code" class="flex-1">{t('Code', 'Code')}</SegmentedControl.Item>
        <SegmentedControl.Item value="result" class="flex-1">{t('Result', 'Result')}</SegmentedControl.Item>
      </SegmentedControl.Root>
      <Button onClick={share} class="md:ms-auto">
        <ShareIcon /> <span class="max-sm:sr-only">{t('Copy link', 'Link copy করুন')}</span>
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
    return why ? reasons[why].status() : busy() ? t('Starting', 'Loading') : t('Runs as you type', 'লিখলেই run হয়');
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
              <span class="min-w-0 wrap-anywhere">{told(now().text)}</span>
            </>
          )}
        </Show>
      </div>
      <span id={HINT} class={`text-quiet max-sm:sr-only ${problem()?.line ? 'sr-only' : ''}`}>
        {t('Esc, then Tab leaves the code', 'Code থেকে বের হতে Esc, তারপর Tab')}
      </span>
      <Show when={problem()?.line}>
        {(line) => (
          <Button size="sm" onClick={() => goTo(line())}>
            {t('Line', 'Line')} {line()}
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
        <Splitter.Handle aria-label={t('Width of the code', 'Code panel-এর width')} class="max-md:hidden" />
        <Splitter.Panel class="relative overflow-hidden max-md:group-data-[side=code]:hidden max-md:group-data-[side=result]:basis-full!">
          <div
            ref={(el: HTMLElement) => {
              place = el;
            }}
            tabindex={-1}
            role="group"
            aria-label={t('Result', 'Result')}
            class="absolute inset-0 outline-none"
          />
          <Show when={waits() || undefined}>
            {(why) => (
              <div class="absolute inset-0 grid place-content-center justify-items-center gap-4 bg-soft p-6 text-center">
                <p class="max-w-xs text-sm text-quiet">{reasons[why()].text()}</p>
                <Button
                  variant="primary"
                  onClick={() => {
                    start();
                    // This button goes away.
                    place.focus();
                  }}
                >
                  <PlayIcon /> {t('Run', 'Run করুন')}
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
  follow();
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
// In a window of the home page the language changes while this page stays.
new MutationObserver(() => {
  if (follow() && disposePage && !waits()) run();
}).observe(root, { attributeFilter: ['lang'] });
