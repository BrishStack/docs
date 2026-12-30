import { For, Show } from '@brishstack/js';
import { Link, useRouter, type ViewProps } from '@brishstack/router';
import { Button } from '@brishstack/ui/button';
import { Heading } from '@brishstack/ui/heading';
import { SearchInput } from '@brishstack/ui/search-input';
import { Text } from '@brishstack/ui/text';
import { kinds, type Query, type Tea } from '../teas.ts';
import { cards, TeaCard } from './card.tsx';

/** Kinds and order are links, and the search is a form: all of it also works before the script is there. */
export function Teas(props: ViewProps<'/teas', Tea[], Query>) {
  const router = useRouter();
  const filter = (part: Partial<Query>) => {
    const { kind, words, sort } = { ...props.search, ...part };
    return { kind: kind || undefined, words: words || undefined, sort: sort || undefined };
  };
  const find = (words: string) => {
    const { next, location } = router.state;
    const now = Object.fromEntries(new URLSearchParams((next ?? location).search));
    router.go('/teas', { search: { ...now, words: words || undefined }, replace: true });
  };

  return (
    <>
      <Heading level={1}>All teas</Heading>
      <div class="grid gap-4">
        <form
          role="search"
          onSubmit={(event) => {
            event.preventDefault();
            find(String(new FormData(event.currentTarget).get('words')));
          }}
        >
          <Show when={props.search.kind}>
            <input type="hidden" name="kind" value={props.search.kind} />
          </Show>
          <SearchInput
            name="words"
            aria-label="Search teas"
            placeholder="Malty, fresh, for the evening …"
            autocomplete="off"
            value={props.search.words}
            onInput={(event) => find(event.currentTarget.value)}
          />
        </form>
        <div class="flex flex-wrap items-center gap-2">
          <nav aria-label="Kinds of tea" class="me-auto flex flex-wrap gap-2">
            <For each={['', ...kinds]}>
              {(kind) => (
                <Button
                  as={Link}
                  size="sm"
                  to="/teas"
                  search={filter({ kind })}
                  variant={props.search.kind === kind ? 'primary' : 'outline'}
                  aria-current={props.search.kind === kind ? 'true' : undefined}
                >
                  {kind || 'All'}
                </Button>
              )}
            </For>
          </nav>
          <Button as={Link} size="sm" variant="ghost" to="/teas" aria-current={undefined} search={filter({ sort: props.search.sort === 'least' ? 'most' : 'least' })}>
            Price {props.search.sort === 'least' ? '↑' : props.search.sort === 'most' ? '↓' : '↕'}
          </Button>
        </div>
      </div>
      <Text role="status" tone="quiet">
        {props.data.length === 1 ? '1 tea' : `${props.data.length} teas`}
      </Text>
      <Show
        when={props.data.length}
        fallback={
          <p>
            None fits.{' '}
            <Link to="/teas" class="underline">
              See all teas
            </Link>
          </p>
        }
      >
        <ul class={cards}>
          <For each={props.data}>{(tea) => <TeaCard tea={tea} />}</For>
        </ul>
      </Show>
    </>
  );
}
