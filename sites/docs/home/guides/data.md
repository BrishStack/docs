# Load data

Data from a server is late, and sometimes it does not come. Your page has to look right in all three cases: while it waits, when it is there, and when it failed.

## Two ways, and when to take which

| The data belongs to | Use | It loads |
| --- | --- | --- |
| a whole page, such as one order | [`load` in the route](https://router.brishstack.com/docs/loading) | before the page shows |
| a part of a page, such as a list at the side | `resource` | when the part is drawn |

With `load`, the old page stays until the new one is ready. Take it when you can: nothing jumps, and a page that is not there can say so.

## A part that waits

```tsx live height=300
import { For, signal } from '@brishstack/js';
import { ErrorBoundary, resource, Suspense } from '@brishstack/js/async';
import { Button } from '@brishstack/ui/button';
import { Skeleton } from '@brishstack/ui/skeleton';

// In place of your server.
const [works, setWorks] = signal(true);
const getTeas = async () => {
  const isUp = works();
  await new Promise((resolve) => setTimeout(resolve, 1200));
  if (!isUp) throw new Error('The server is asleep.');
  return ['Assam', 'Darjeeling', 'Sylhet green'];
};

const Teas = () => {
  const [teas, { refetch }] = resource(getTeas);
  return (
    <>
      <ul class="mb-4" aria-busy={teas.loading ? 'true' : 'false'}>
        <For each={teas()}>{(tea) => <li>{tea}</li>}</For>
      </ul>
      <Button loading={teas.loading} onClick={() => refetch()}>
        Load again
      </Button>
    </>
  );
};

export default () => (
  <section class="card w-full max-w-sm p-5">
    <label class="mb-4 flex items-center gap-2">
      <input type="checkbox" class="checkbox" checked onChange={(event) => setWorks(event.currentTarget.checked)} />
      The server works
    </label>
    <ErrorBoundary
      fallback={(_error, reset) => (
        <div role="alert">
          <p class="mb-3">The teas did not come.</p>
          <Button onClick={reset}>Try again</Button>
        </div>
      )}
    >
      <Suspense
        fallback={
          <div class="grid gap-2">
            <Skeleton class="h-5" />
            <Skeleton class="h-5" />
            <Skeleton class="h-5" />
          </div>
        }
      >
        <Teas />
      </Suspense>
    </ErrorBoundary>
  </section>
);
```

Press "Load again": the old list stays while the new one comes. Then switch the server off, and press it once more.

- **`Suspense` shows something else while there is no data yet.** A `Skeleton` has the size of what comes, so that nothing jumps.
- **`ErrorBoundary` catches what failed.** `reset` draws the part again, which also asks the server again.
- **`teas()` is the data, `teas.loading` says that some is on its way.**

## When the question changes

Give `resource` the question first. When it changes, it asks again, and an old answer that comes late is thrown away:

```tsx
import { signal } from '@brishstack/js';
import { resource } from '@brishstack/js/async';

const [word, setWord] = signal('');
const [found] = resource(word, (text, { signal }) =>
  fetch(`/api/teas?find=${encodeURIComponent(text)}`, { signal }).then((answer) => {
    if (!answer.ok) throw new Error(`The server said ${answer.status}`);
    return answer.json();
  }),
);
```

Pass on the `signal`: then the browser stops the request that nobody needs any more. While `word` is `false`, `null` or `undefined`, nothing is asked.

## Show a change at once

`mutate` writes a value without asking the server. So a page can show what someone did right away, and ask afterwards:

```ts
import { resource } from '@brishstack/js/async';

const [teas, { mutate, refetch }] = resource(getTeas);

const add = async (name: string) => {
  const before = teas() ?? [];
  mutate([...before, name]);
  try {
    await send(name);
    await refetch();
  } catch {
    mutate(before);
  }
};
```

When it fails, the old list comes back. Tell people about it too, for example with a [Toast](https://ui.brishstack.com/docs/toast).

## More

- [Everything about `resource`](https://js.brishstack.com/docs/async)
- [Waiting and errors of whole pages](https://router.brishstack.com/docs/loading#waiting-and-errors)
- [Data that is there with the first page](server.md)
