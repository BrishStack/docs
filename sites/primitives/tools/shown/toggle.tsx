// From the guide, by `make.mjs`.
import { signal } from '@brishstack/js';
import { Toggle } from '@brishstack/primitives/toggle';

export default () => {
  const [bold, setBold] = signal(false);

  return (
    <>
      <Toggle
        aria-label="Bold"
        pressed={bold()}
        onPressedChange={setBold}
        class="btn data-[state=on]:bg-primary data-[state=on]:text-on-primary"
      >
        B
      </Toggle>
      <p class={bold() ? 'font-bold' : undefined}>Good tea takes time.</p>
    </>
  );
};
