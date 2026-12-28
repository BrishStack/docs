import { For, signal } from '@brishstack/js';
import { pages } from './pages.js';

export default () => {
  const [at, setAt] = signal(0);
  const now = () => pages[at()]!;
  return (
    <div class="w-full text-start">
      <div class="mb-3 flex flex-wrap gap-1.5" role="group" aria-label="Guide">
        <For each={pages}>{({ name }, i) => <button type="button" aria-pressed={String(at() === i())} onClick={() => setAt(i())} class="min-h-10 cursor-pointer rounded-full border border-(--brand-line) bg-surface px-4 text-base aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-canvas">{name}</button>}</For>
      </div>
      <div class="grid overflow-hidden rounded-panel border border-(--brand-line) bg-surface lg:grid-cols-[2fr_3fr]">
        <div class="min-w-0 border-line max-lg:border-b lg:border-e">
          <p class="border-b border-line px-5 py-3 text-base text-quiet">What you write, <span class="font-mono text-sm">docs/{now().file}</span></p>
          <pre tabindex="0" aria-label="The Markdown" class="h-72 overflow-auto p-5 font-mono text-sm/6 whitespace-pre-wrap lg:h-[29rem]">{now().text}</pre>
        </div>
        <div class="min-w-0">
          <p class="border-b border-line px-5 py-3 text-base text-quiet">What readers get, <span class="font-mono text-sm">{now().address.replace('/sample', '')}</span></p>
          <iframe title="The page" src={now().address} class="h-[29rem] w-full bg-canvas" />
        </div>
      </div>
    </div>
  );
};
