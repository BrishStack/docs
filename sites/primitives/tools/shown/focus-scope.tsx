// From the guide, by `make.mjs`.
import { Show, signal } from '@brishstack/js';
import { FocusScope } from '@brishstack/primitives/focus-scope';

export default () => {
  const [open, setOpen] = signal(false);

  return (
    <>
      <button type="button" class="btn" onClick={() => setOpen(true)}>
        Rename
      </button>
      <Show when={open()}>
        <FocusScope
          trapped
          role="group"
          aria-label="Rename"
          class="card flex-row gap-2 p-3"
        >
          <input aria-label="Name" class="input" />
          <button type="button" class="btn" onClick={() => setOpen(false)}>
            Save
          </button>
        </FocusScope>
      </Show>
    </>
  );
};
