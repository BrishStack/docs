import { Show, signal } from '@brishstack/js';
import { createRouter, memory, route } from '@brishstack/router/core';

const router = createRouter({ history: memory('/note'), routes: [route('/note', { view: 'note' }), route('/teas', { view: 'teas' })] });
export default () => {
  const [view, setView] = signal(router.state.matches[0]!.view as string);
  const [saved, setSaved] = signal('Two bags of Assam');
  const [text, setText] = signal(saved());
  const [answer, setAnswer] = signal<((leave: boolean) => void) | undefined>(undefined);
  router.subscribe((state) => setView(state.matches[0]!.view as string));
  router.block(() => text() !== saved(), () => new Promise<boolean>((done) => setAnswer(() => done)));
  const say = (leave: boolean) => { answer()?.(leave); setAnswer(undefined); if (leave) setText(saved()); };
  const tab = 'min-h-10 cursor-pointer rounded-row px-4 text-base text-quiet aria-[current]:bg-soft aria-[current]:font-semibold aria-[current]:text-ink';
  return (
    <div class="w-full p-5 text-start sm:p-7">
      <nav aria-label="Pages" class="flex gap-1">
        <button type="button" class={tab} aria-current={view() === 'note' ? 'page' : undefined} onClick={() => router.go('/note')}>Note</button>
        <button type="button" class={tab} aria-current={view() === 'teas' ? 'page' : undefined} onClick={() => router.go('/teas')}>Teas</button>
      </nav>
      <div class="mt-5 min-h-44">
        <Show when={view() === 'note'} fallback={<p class="text-lg">Another page. Go back to the note, change it, and try to leave.</p>}>
          <label class="grid gap-2 text-base font-semibold">Change this note, then press Teas
            <input class="input h-11 text-lg font-normal" value={text()} onInput={(event) => setText((event.currentTarget as HTMLInputElement).value)} />
          </label>
          <div class="mt-4 flex flex-wrap items-center gap-2" role="status">
            <Show when={answer()} fallback={<button type="button" class="btn btn-outline min-h-10" disabled={text() === saved()} onClick={() => setSaved(text())}>{text() === saved() ? 'Saved' : 'Save'}</button>}>
              <span class="me-2 text-base">Leave without saving?</span>
              <button type="button" class="btn btn-primary min-h-10" onClick={() => say(false)}>Stay</button>
              <button type="button" class="btn btn-outline min-h-10" onClick={() => say(true)}>Leave</button>
            </Show>
          </div>
        </Show>
      </div>
    </div>
  );
};
