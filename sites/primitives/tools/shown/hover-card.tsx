// From the guide, by `make.mjs`.
import { HoverCard } from '@brishstack/primitives/hover-card';

export default () => (
  <p>
    Written by{' '}
    <HoverCard.Root openDelay={300} offset={6}>
      <HoverCard.Trigger href="#ada" class="link">
        Ada
      </HoverCard.Trigger>
      <HoverCard.Content class="card z-10 p-3">
        Mathematician. Joined 2024.
      </HoverCard.Content>
    </HoverCard.Root>
  </p>
);
