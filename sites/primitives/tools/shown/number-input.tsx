// From the guide, by `make.mjs`.
import { NumberInput } from '@brishstack/primitives/number-input';

export default () => (
  <NumberInput.Root
    min={0}
    max={99}
    defaultValue={2}
    name="quantity"
    class="flex gap-2"
  >
    <NumberInput.Decrement aria-label="Less" class="btn">
      −
    </NumberInput.Decrement>
    <NumberInput.Input aria-label="Quantity" class="input w-16 text-center" />
    <NumberInput.Increment aria-label="More" class="btn">
      +
    </NumberInput.Increment>
  </NumberInput.Root>
);
