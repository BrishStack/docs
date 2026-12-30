// From the guide, by `make.mjs`.
import { Accordion } from '@brishstack/primitives/accordion';

const trigger = 'w-full py-3 text-start font-semibold';

export default () => (
  <Accordion.Root
    type="single"
    collapsible
    defaultValue="shipping"
    class="w-full max-w-sm"
  >
    <Accordion.Item value="shipping" class="border-b border-line">
      <Accordion.Header as="h2">
        <Accordion.Trigger class={trigger}>
          How long does shipping take?
        </Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Content class="pb-3">Two to four days.</Accordion.Content>
    </Accordion.Item>
    <Accordion.Item value="returns" class="border-b border-line">
      <Accordion.Header as="h2">
        <Accordion.Trigger class={trigger}>
          Can I send it back?
        </Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Content class="pb-3">Yes, within 30 days.</Accordion.Content>
    </Accordion.Item>
  </Accordion.Root>
);
