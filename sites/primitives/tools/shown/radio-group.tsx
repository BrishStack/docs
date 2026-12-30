// From the guide, by `make.mjs`.
import { For } from '@brishstack/js';
import { RadioGroup } from '@brishstack/primitives/radio-group';

const sizes = [
  { value: 's', name: 'Small' },
  { value: 'm', name: 'Medium' },
  { value: 'l', name: 'Large' },
];

export default () => (
  <RadioGroup.Root
    aria-label="Size"
    name="size"
    defaultValue="m"
    class="grid gap-3"
  >
    <For each={sizes}>
      {(size) => (
        <RadioGroup.Item value={size.value} class="flex items-center gap-2">
          <span class="grid size-5 place-items-center rounded-full border border-edge">
            <RadioGroup.Indicator class="size-2.5 rounded-full bg-primary" />
          </span>
          {size.name}
        </RadioGroup.Item>
      )}
    </For>
  </RadioGroup.Root>
);
