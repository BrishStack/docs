import { For, memo, Show, signal } from '@brishstack/js';
import { compile } from '@brishstack/css';
import { getDiagnostics } from '@brishstack/css/tooling';

// The name of the package, in the letters of the logos.
const NAME =
  'M77 0L142 0L142 34L77 34C65.025 34 54.395 38.794 46.594 46.594C38.794 54.395 34 65.025 34 77L34 113C34 124.975 38.794 135.605 46.594 143.406C54.395 151.206 65.025 156 77 156L142 156L142 190L77 190C55.838 190 36.468 181.362 22.553 167.447C8.638 153.532 0 134.162 0 113L0 77C0 55.838 8.638 36.468 22.553 22.553C36.468 8.638 55.838 0 77 0ZM222 0L302 0L302 34L222 34C215.824 34 210.444 36.443 206.444 40.444C202.443 44.444 200 49.824 200 56C200 62.176 202.443 67.556 206.444 71.556C210.444 75.557 215.824 78 222 78L256 78C271.363 78 285.483 84.287 295.598 94.402C305.713 104.517 312 118.637 312 134C312 149.363 305.713 163.483 295.598 173.598C285.483 183.713 271.363 190 256 190L176 190L176 156L256 156C262.176 156 267.556 153.557 271.556 149.556C275.557 145.556 278 140.176 278 134C278 127.824 275.557 122.444 271.556 118.444C267.556 114.443 262.176 112 256 112L222 112C206.637 112 192.517 105.713 182.402 95.598C172.287 85.483 166 71.363 166 56C166 40.637 172.287 26.517 182.402 16.402C192.517 6.287 206.637 0 222 0ZM392 0L472 0L472 34L392 34C385.824 34 380.444 36.443 376.444 40.444C372.443 44.444 370 49.824 370 56C370 62.176 372.443 67.556 376.444 71.556C380.444 75.557 385.824 78 392 78L426 78C441.363 78 455.483 84.287 465.598 94.402C475.713 104.517 482 118.637 482 134C482 149.363 475.713 163.483 465.598 173.598C455.483 183.713 441.363 190 426 190L346 190L346 156L426 156C432.176 156 437.556 153.557 441.556 149.556C445.557 145.556 448 140.176 448 134C448 127.824 445.557 122.444 441.556 118.444C437.556 114.443 432.176 112 426 112L392 112C376.637 112 362.517 105.713 352.402 95.598C342.287 85.483 336 71.363 336 56C336 40.637 342.287 26.517 352.402 16.402C362.517 6.287 376.637 0 392 0Z';
const looks = [
  ['Cut', 'fill-lagoon-500 stroke-ink stroke-4 -skew-x-12'],
  ['Drawn', 'fill-transparent stroke-ink stroke-2'],
  ['Lifted', 'fill-turmeric-400 -rotate-3 drop-shadow-2xl'],
  ['Dashed', 'fill-lagoon-100 stroke-lagoon-700 stroke-3 [stroke-dasharray:14_7]'],
] as const;

export default () => {
  const [classes, setClasses] = signal<string>(looks[0][1]);
  const result = memo(() => compile('@import "@brishstack/css";', { candidates: classes().split(/\s+/).filter(Boolean) }).css);
  const rules = memo(() => /@layer bs\.utilities \{\n([\s\S]*?)\n\}/.exec(result())?.[1]?.replace(/^ {2}/gm, '') ?? '');
  // Colours of the palette that this page does not have already.
  const values = memo(() => [...result().matchAll(/(--(?:color-[a-z]+-\d+|drop-shadow-[\w-]+)): ([^;]+);/g)].map(([, name, value]) => `${name}:${value}`).join(';'));
  const wrong = memo(() => getDiagnostics(`<a class="${classes().replaceAll('"', '')}">`));
  return (
    <div class="w-full">
      <style>{`@layer bs.utilities { ${rules()} }`}</style>
      <div class="grid lg:grid-cols-[1fr_22rem] border border-line rounded-panel overflow-hidden">
        <div class="grid place-items-center overflow-hidden px-8 py-10 sm:px-16 sm:py-14" style={values()}>
          <svg viewBox="-6 -6 494 202" class={`w-full max-w-2xl overflow-visible transition-all duration-300 motion-reduce:transition-none ${classes()}`} role="img" aria-label="The letters CSS, in the look of your classes">
            <path d={NAME} />
          </svg>
        </div>
        <pre tabindex="0" aria-label="The CSS of these classes" class="hidden lg:block h-96 overflow-auto border-s border-line p-5 font-mono text-[.8125rem]/6 text-quiet">{rules()}</pre>
      </div>
      <div class="mt-3 flex flex-wrap items-center gap-2">
        <input
          aria-label="Classes of the letters"
          spellcheck="false"
          autocapitalize="off"
          class="input min-w-0 flex-1 basis-full md:basis-0 h-12 px-4 font-mono text-base"
          value={classes()}
          onInput={(event) => setClasses((event.currentTarget as HTMLInputElement).value)}
        />
        <For each={looks}>
          {([name, value]) => (
            <button type="button" class="btn btn-outline min-h-12" aria-pressed={String(classes() === value)} onClick={() => setClasses(value)}>{name}</button>
          )}
        </For>
      </div>
      <p role="status" class="mt-2 min-h-6 text-base">
        <Show when={wrong()[0]} fallback={<span class="text-quiet">Change the classes. The letters and the CSS follow.</span>}>{(each) => <span class="text-danger-text">{each().message}</span>}</Show>
      </p>
    </div>
  );
};
