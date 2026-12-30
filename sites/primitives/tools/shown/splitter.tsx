// From the guide, by `make.mjs`.
import { Splitter } from '@brishstack/primitives/splitter';

export default () => (
  <Splitter.Root
    defaultSize={30}
    min={15}
    max={70}
    step={5}
    class="h-36 w-full max-w-md border border-line"
  >
    <Splitter.Panel class="p-3">List</Splitter.Panel>
    <Splitter.Handle
      aria-label="Resize list"
      class="w-3 cursor-col-resize touch-none bg-line"
    />
    <Splitter.Panel class="p-3">Detail</Splitter.Panel>
  </Splitter.Root>
);
