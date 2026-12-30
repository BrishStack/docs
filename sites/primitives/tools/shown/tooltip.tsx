// From the guide, by `make.mjs`.
import { Tooltip } from '@brishstack/primitives/tooltip';

const tip = 'z-10 rounded-control bg-primary px-3 py-1.5 text-on-primary';

export default () => (
  <Tooltip.Provider>
    <Tooltip.Root offset={6}>
      <Tooltip.Trigger class="btn">Save</Tooltip.Trigger>
      <Tooltip.Content class={tip}>Also with Ctrl+S</Tooltip.Content>
    </Tooltip.Root>
    <Tooltip.Root offset={6}>
      <Tooltip.Trigger class="btn">Print</Tooltip.Trigger>
      <Tooltip.Content class={tip}>Also with Ctrl+P</Tooltip.Content>
    </Tooltip.Root>
  </Tooltip.Provider>
);
