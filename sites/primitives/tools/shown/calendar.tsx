// From the guide, by `make.mjs`.
import { signal } from '@brishstack/js';
import {
  Calendar,
  type CalendarDate,
  toISODate,
  today,
} from '@brishstack/primitives/calendar';

const grid =
  '[&_button]:size-9 [&_button]:rounded-control [&_[data-outside]]:text-quiet [&_[data-selected]]:bg-primary [&_[data-selected]]:text-on-primary';

export default () => {
  const [day, setDay] = signal<CalendarDate>(today());

  return (
    <div class="grid justify-items-center gap-3">
      <Calendar.Root value={day()} onValueChange={setDay} class="card p-3">
        <div class="flex items-center justify-between">
          <Calendar.Previous aria-label="Previous month" class="btn">
            ‹
          </Calendar.Previous>
          <Calendar.Heading class="font-semibold" />
          <Calendar.Next aria-label="Next month" class="btn">
            ›
          </Calendar.Next>
        </div>
        <Calendar.Grid class={grid} />
      </Calendar.Root>
      <p role="status">Delivery on {toISODate(day())}</p>
    </div>
  );
};
