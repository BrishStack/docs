// From the guide, by `make.mjs`.
import { Popover } from '@brishstack/primitives/popover';

export default () => (
  <Popover.Root placement="bottom-start" offset={10}>
    <Popover.Trigger class="btn">Filters</Popover.Trigger>
    <Popover.Content
      aria-label="Filter options"
      class="card z-10 gap-3 overflow-visible p-4"
    >
      <input aria-label="Search" placeholder="Search" class="input" />
      <Popover.Close class="btn">Done</Popover.Close>
      <Popover.Arrow class="size-2.5 rotate-45 bg-surface data-[placement^=bottom]:-top-1.5 data-[placement^=bottom]:border-s data-[placement^=bottom]:border-t data-[placement^=bottom]:border-line data-[placement^=top]:-bottom-1.5 data-[placement^=top]:border-e data-[placement^=top]:border-b data-[placement^=top]:border-line" />
    </Popover.Content>
  </Popover.Root>
);
