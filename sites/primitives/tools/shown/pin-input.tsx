// From the guide, by `make.mjs`.
import { signal } from '@brishstack/js';
import { PinInput } from '@brishstack/primitives/pin-input';

const box = 'input w-11 text-center';

export default () => {
  const [code, setCode] = signal('');

  return (
    <div class="grid gap-3">
      <PinInput.Root
        length={4}
        onComplete={setCode}
        aria-label="Code"
        class="flex gap-2"
      >
        <PinInput.Input index={0} aria-label="Digit 1" class={box} />
        <PinInput.Input index={1} aria-label="Digit 2" class={box} />
        <PinInput.Input index={2} aria-label="Digit 3" class={box} />
        <PinInput.Input index={3} aria-label="Digit 4" class={box} />
      </PinInput.Root>
      <p role="status">
        {code() ? `Checking ${code()}` : 'We sent it to your phone.'}
      </p>
    </div>
  );
};
