// From the guide, by `make.mjs`.
import { Select } from '@brishstack/primitives/select';

const item =
  'rounded-row px-3 py-1.5 focus:bg-soft data-[state=checked]:font-semibold';

export default () => (
  <Select.Root name="size" defaultValue="m" offset={6}>
    <Select.Trigger aria-label="Size" class="input flex w-48 justify-between">
      <Select.Value placeholder="Pick a size" />
      <span aria-hidden="true">▾</span>
    </Select.Trigger>
    <Select.Content class="card z-10 min-w-(--anchor-width) p-1.5">
      <Select.Item value="s" class={item}>
        Small
      </Select.Item>
      <Select.Item value="m" class={item}>
        Medium
      </Select.Item>
      <Select.Item value="l" class={item}>
        Large
      </Select.Item>
    </Select.Content>
  </Select.Root>
);
