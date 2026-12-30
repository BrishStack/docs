// From the guide, by `make.mjs`.
import { VirtualList } from '@brishstack/primitives/virtual-list';

const customers = Array.from(
  { length: 10_000 },
  (_, index) => `Customer ${index + 1}`,
);

export default () => (
  <VirtualList
    count={customers.length}
    itemSize={32}
    height={224}
    aria-label="Customers"
    class="w-full max-w-xs border border-line px-3"
  >
    {(index) => customers[index]}
  </VirtualList>
);
