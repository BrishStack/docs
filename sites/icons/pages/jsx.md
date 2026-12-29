# JSX

Every icon is a component for `@brishstack/js`, named after the icon: `trash` is `TrashIcon`.

```tsx live
import { DownloadIcon, StarIcon } from '@brishstack/icons/jsx';

export default () => (
  <div class="flex gap-2">
    <button type="button" class="btn btn-primary">
      <DownloadIcon /> Download
    </button>
    <button type="button" class="btn btn-outline">
      <StarIcon variant="fill" label="Saved" />
    </button>
  </div>
);
```

They take [the options](look.md#the-options) and every attribute of an `<svg>`. This part is for an app made with `@brishstack/js`. The others need nothing but `@brishstack/icons`.

## A name that comes from data

When the name is only known later, such as from a CMS, use `Icon`. Register the icons it may draw:

```tsx
import { registerIcons } from '@brishstack/icons';
import { Icon } from '@brishstack/icons/jsx';
import { home, mail, trash } from '@brishstack/icons/set';

registerIcons({ home, mail, trash });

export const Row = (props: { icon: string; text: string }) => (
  <li><Icon name={props.icon} /> {props.text}</li>
);
```

`import '@brishstack/icons/all'` registers every icon. That is easy, and it puts all of them into your bundle. A name that is not registered leaves an empty place of the right size.
