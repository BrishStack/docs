// From the guide, by `make.mjs`.
import { ToggleGroup } from '@brishstack/primitives/toggle-group';

const item = 'btn data-[state=on]:bg-primary data-[state=on]:text-on-primary';

export default () => (
  <ToggleGroup.Root
    aria-label="Align"
    type="single"
    defaultValue="left"
    class="flex gap-1"
  >
    <ToggleGroup.Item value="left" class={item}>
      Left
    </ToggleGroup.Item>
    <ToggleGroup.Item value="center" class={item}>
      Center
    </ToggleGroup.Item>
    <ToggleGroup.Item value="right" class={item}>
      Right
    </ToggleGroup.Item>
  </ToggleGroup.Root>
);
