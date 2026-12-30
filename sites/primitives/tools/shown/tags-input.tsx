// From the guide, by `make.mjs`.
import { TagsInput } from '@brishstack/primitives/tags-input';

export default () => (
  <TagsInput.Root
    defaultValue={['tea', 'milk']}
    labels={{ remove: (tag) => `Remove ${tag}` }}
    max={5}
    name="tag"
    class="flex w-full max-w-sm flex-wrap gap-2"
  >
    <TagsInput.List>
      {(tag) => (
        <TagsInput.Item value={tag} class="rounded-control bg-soft px-3 py-1.5">
          {tag} <TagsInput.Remove class="px-1">×</TagsInput.Remove>
        </TagsInput.Item>
      )}
    </TagsInput.List>
    <TagsInput.Input aria-label="Tags" class="input" />
  </TagsInput.Root>
);
