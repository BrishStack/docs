// From the guide, by `make.mjs`.
import { Tabs } from '@brishstack/primitives/tabs';

const tab =
  'border-b-2 border-transparent px-4 py-2 data-[state=active]:border-primary data-[state=active]:font-semibold';

export default () => (
  <Tabs.Root defaultValue="account" class="w-full max-w-sm">
    <Tabs.List aria-label="Settings" class="border-b border-line">
      <Tabs.Trigger value="account" class={tab}>
        Account
      </Tabs.Trigger>
      <Tabs.Trigger value="security" class={tab}>
        Security
      </Tabs.Trigger>
      <Tabs.Trigger value="letters" class={tab}>
        Letters
      </Tabs.Trigger>
    </Tabs.List>
    <Tabs.Content value="account" class="p-4">
      Your name and your address.
    </Tabs.Content>
    <Tabs.Content value="security" class="p-4">
      Your password was changed in June.
    </Tabs.Content>
    <Tabs.Content value="letters" class="p-4">
      We write once a month.
    </Tabs.Content>
  </Tabs.Root>
);
