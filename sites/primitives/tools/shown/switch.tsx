// From the guide, by `make.mjs`.
import { Label } from '@brishstack/primitives/label';
import { Switch } from '@brishstack/primitives/switch';

export default () => (
  <>
    <Label for="wifi">Wi-Fi</Label>
    <Switch.Root
      id="wifi"
      name="wifi"
      defaultChecked
      class="flex w-11 rounded-full bg-edge p-1 data-[state=checked]:justify-end data-[state=checked]:bg-primary"
    >
      <Switch.Thumb class="size-4 rounded-full bg-surface" />
    </Switch.Root>
  </>
);
