// From the guide, by `make.mjs`.
import { Collapsible } from '@brishstack/primitives/collapsible';

export default () => (
  <Collapsible.Root class="w-full max-w-xs">
    <Collapsible.Trigger class="btn">Delivery details</Collapsible.Trigger>
    <Collapsible.Content class="pt-3">
      Between 9 and 12. Someone must be at home.
    </Collapsible.Content>
  </Collapsible.Root>
);
