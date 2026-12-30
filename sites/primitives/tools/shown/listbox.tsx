// From the guide, by `make.mjs`.
import { Listbox } from '@brishstack/primitives/listbox';

const item =
  'rounded-row px-3 py-1.5 aria-selected:bg-soft aria-selected:font-semibold';

export default () => (
  <Listbox.Root
    aria-label="Fruit"
    type="multiple"
    name="fruit"
    defaultValue={['apple']}
    class="card w-full max-w-60 p-1.5"
  >
    <Listbox.Item value="apple" class={item}>
      Apple
    </Listbox.Item>
    <Listbox.Item value="mango" class={item}>
      Mango
    </Listbox.Item>
    <Listbox.Item value="pear" class={item}>
      Pear
    </Listbox.Item>
  </Listbox.Root>
);
