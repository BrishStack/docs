import { onMount, Show, signal } from '@brishstack/js';
import { COUNT, forget, left, progress, show } from './progress.js';

/** The way into the tutorial: at its beginning, or where the reader stopped. */
export default () => {
  const [open, setOpen] = signal(left());
  const [begun, setBegun] = signal(Object.keys({ ...progress().steps, ...progress().code }).length > 0);
  onMount(show);

  const link = (step: number) => document.querySelector<HTMLAnchorElement>(`.tut-bar [data-step="${step}"]`)?.href;
  const again = () => {
    forget();
    setOpen(left());
    setBegun(false);
  };

  return (
    <div class="flex flex-wrap items-center gap-3">
      <a class="btn btn-primary" href={link(open()[0] ?? 1)}>
        {!begun() ? 'Begin with step 1' : open().length ? `Go on with step ${open()[0]}` : 'Look at step 1 again'}
      </a>
      <Show when={begun()}>
        <button type="button" class="btn btn-outline" onClick={again}>
          Start from the beginning
        </button>
        <span class="text-quiet">
          {open().length ? `${COUNT - open().length} of ${COUNT} steps done` : `All ${COUNT} steps done. You built a whole app.`}
        </span>
      </Show>
    </div>
  );
};
