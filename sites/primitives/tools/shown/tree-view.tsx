// From the guide, by `make.mjs`.
import { TreeView } from '@brishstack/primitives/tree-view';

const item =
  'outline-none [&>ul]:ps-6 [&>[data-tree-row]]:block [&>[data-tree-row]]:rounded-row [&>[data-tree-row]]:px-2 [&>[data-tree-row]]:py-1 [&[aria-expanded=true]>[data-tree-row]>span:first-child]:rotate-90 [&[aria-selected=true]>[data-tree-row]]:font-semibold [&:focus-visible>[data-tree-row]]:outline-2 [&:focus-visible>[data-tree-row]]:outline-ring';

const Arrow = () => <span class="me-1.5 inline-block">▸</span>;

export default () => (
  <TreeView.Root
    aria-label="Files"
    defaultExpanded={['src']}
    class="w-full max-w-60"
  >
    <TreeView.Item value="src" label="src" before={<Arrow />} class={item}>
      <TreeView.Item value="src/index.ts" label="index.ts" class={item} />
      <TreeView.Item value="src/theme.ts" label="theme.ts" class={item} />
    </TreeView.Item>
    <TreeView.Item value="test" label="test" before={<Arrow />} class={item}>
      <TreeView.Item
        value="test/index.test.ts"
        label="index.test.ts"
        class={item}
      />
    </TreeView.Item>
    <TreeView.Item value="readme" label="README.md" class={item} />
  </TreeView.Root>
);
