// From the guide, by `make.mjs`.
import { signal } from '@brishstack/js';
import { type CalendarDate, toISODate } from '@brishstack/primitives/calendar';
import { DateField } from '@brishstack/primitives/date-field';

export default () => {
  const [born, setBorn] = signal<CalendarDate | null>({
    year: 1994,
    month: 6,
    day: 12,
  });
  const text = () => {
    const date = born();
    return date ? toISODate(date) : 'Not a whole date yet';
  };

  return (
    <div class="grid gap-3">
      <DateField.Root
        aria-label="Born"
        name="born"
        value={born()}
        onValueChange={setBorn}
        class="input flex gap-1 [&_input]:text-center"
      />
      <p role="status">{text()}</p>
    </div>
  );
};
