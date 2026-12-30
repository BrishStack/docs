// From the guide, by `make.mjs`.
import { signal } from '@brishstack/js';
import { TimeField, type TimeValue } from '@brishstack/primitives/time-field';

export default () => {
  const [start, setStart] = signal<TimeValue | null>({
    hour: 9,
    minute: 30,
    second: 0,
  });

  return (
    <div class="grid gap-3">
      <TimeField.Root
        aria-label="Starts at"
        name="start"
        value={start()}
        onValueChange={setStart}
        class="input flex gap-1 [&_input]:text-center"
      />
      <p role="status">
        {start()
          ? `${start()?.hour} h ${start()?.minute} min`
          : 'Not a whole time yet'}
      </p>
    </div>
  );
};
