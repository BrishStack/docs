// From the guide, by `make.mjs`.
import { Calendar, today } from '@brishstack/primitives/calendar';
import { DatePicker } from '@brishstack/primitives/date-picker';

const grid =
  '[&_button]:size-9 [&_button]:rounded-control [&_[data-outside]]:text-quiet [&_[aria-disabled]]:opacity-50 [&_[data-selected]]:bg-primary [&_[data-selected]]:text-on-primary';

export default () => (
  <DatePicker.Root defaultValue={today()} min={today()} offset={6}>
    <DatePicker.Field
      aria-label="Due"
      name="due"
      class="input flex w-auto gap-1 [&_input]:text-center"
    />
    <DatePicker.Trigger aria-label="Choose date" class="btn">
      ▾
    </DatePicker.Trigger>
    <DatePicker.Content aria-label="Due date" class="card z-10 p-3">
      <DatePicker.Calendar>
        <div class="flex items-center justify-between">
          <Calendar.Previous
            aria-label="Previous month"
            class="btn data-disabled:opacity-50"
          >
            ‹
          </Calendar.Previous>
          <Calendar.Heading class="font-semibold" />
          <Calendar.Next aria-label="Next month" class="btn">
            ›
          </Calendar.Next>
        </div>
        <Calendar.Grid class={grid} />
      </DatePicker.Calendar>
    </DatePicker.Content>
  </DatePicker.Root>
);
