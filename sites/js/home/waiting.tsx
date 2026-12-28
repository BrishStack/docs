import { For, signal } from '@brishstack/js';
import { ErrorBoundary, resource, Suspense } from '@brishstack/js/async';

const about: Record<string, string> = {
  Assam: 'Strong and malty. Four minutes, with milk if you like.',
  Darjeeling: 'Light, like muscat grapes. Three minutes, at 90 °C.',
  Oolong: 'Between green and black. Pour it up to five times.',
};
/** As a server would answer: late, and not always. */
const ask = (name: string, signal: AbortSignal) =>
  new Promise<string>((done, stop) => {
    const timer = setTimeout(() => (about[name] ? done(about[name]) : stop(new Error(`There is no ${name}.`))), 900);
    signal.addEventListener('abort', () => clearTimeout(timer));
  });

function Tea(props: { name: string }) {
  const [text] = resource(() => props.name, (name, { signal }) => ask(name, signal));
  return <p class="text-lg">{text()}</p>;
}

export default () => {
  const [name, setName] = signal('Assam');
  return (
    <div class="w-full p-6 sm:p-8">
      <div class="flex flex-wrap gap-2" role="group" aria-label="Tea">
        <For each={[...Object.keys(about), 'Coffee']}>
          {(each) => <button type="button" class="btn btn-outline min-h-10 aria-pressed:bg-ink aria-pressed:text-canvas" aria-pressed={String(name() === each)} onClick={() => setName(each)}>{each}</button>}
        </For>
      </div>
      <div class="mt-6 min-h-24" role="status">
        <For each={[name()]}>
          {(each) => (
            <ErrorBoundary fallback={(error: unknown) => <p class="text-lg text-danger-text">{(error as Error).message} Choose another one.</p>}>
              <Suspense fallback={<p class="flex items-center gap-3 text-lg text-quiet"><span class="spinner" />Asking for {each} …</p>}>
                <Tea name={each} />
              </Suspense>
            </ErrorBoundary>
          )}
        </For>
      </div>
    </div>
  );
};
