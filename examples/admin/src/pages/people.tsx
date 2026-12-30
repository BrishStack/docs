import { MoreHorizontalIcon, PlusIcon } from '@brishstack/icons/jsx';
import { For, Show, signal } from '@brishstack/js';
import { DropdownMenu } from '@brishstack/primitives/dropdown-menu';
import { Link, Outlet, useRouter, type ViewProps } from '@brishstack/router';
import { Ask, button, Choice, card, Face, field, floating, link, quiet, round, row, Sign, strong } from '../look.tsx';
import { type Person, type Role, roles, type State, setState } from '../server.ts';
import { can, me } from '../session.ts';
import { failed, toaster } from '../toaster.ts';
import { month, t } from '../words.ts';

type Query = { words: string; role: Role | '' };

/** The filters stay while the list below them loads. */
export function People(props: ViewProps<'/people', unknown, Query>) {
  const router = useRouter();
  const filter = (part: Partial<Query>, replace = false) => {
    // From the address on its way: while a list loads, `props.search` is still the old one.
    const { next, location } = router.state;
    const now = Object.fromEntries(new URLSearchParams((next ?? location).search));
    router.go('/people', { search: Object.fromEntries(Object.entries({ ...now, ...part }).filter(([, value]) => value)), replace });
  };
  return (
    <>
      <div class="flex flex-wrap items-center justify-between gap-3">
        <h1 class="text-3xl font-semibold">{t().people}</h1>
        <Show when={can('people.change')}>
          <Link to="/people/new" class={strong}>
            <PlusIcon /> {t().newPerson}
          </Link>
        </Show>
      </div>
      <div class="flex flex-wrap gap-3">
        <input
          type="search"
          aria-label={t().search}
          placeholder={t().search}
          class={`${field} min-w-56 flex-1 placeholder:text-quiet`}
          value={props.search.words}
          onInput={(event) => filter({ words: event.currentTarget.value }, true)}
        />
        <Choice
          label={t().role}
          value={props.search.role || 'all'}
          onChange={(role) => filter({ role: role === 'all' ? '' : (role as Role) })}
          options={[{ value: 'all', label: t().allRoles }, ...roles.map((role) => ({ value: role, label: t().roles[role] }))]}
          class="w-48 max-sm:w-full"
        />
      </div>
      <Outlet />
    </>
  );
}

export function PeopleList(props: ViewProps<'/', Person[], Query>) {
  const router = useRouter();
  const [leaving, setLeaving] = signal<Person | undefined>(undefined);

  const change = async (person: Person, state: State | undefined) => {
    try {
      await setState(person.id, state);
      const said = state === 'active' ? t().resumed : state ? t().paused : t().removed;
      toaster.add({ title: said(person.name) });
      router.reload();
    } catch (error) {
      failed(error);
    }
  };

  return (
    <>
      <p role="status" class={quiet}>
        {t().found(props.data.length)}
      </p>
      <Show
        when={props.data.length}
        fallback={
          <div class="grid justify-items-start gap-3">
            <p class="text-xl font-semibold">{t().nobody}</p>
            <p>{t().nobodyTry}</p>
            <Link to="/people" class={button}>
              {t().showAll}
            </Link>
          </div>
        }
      >
        <ul class={`${card} divide-y divide-line`}>
          <For each={props.data}>
            {(person) => (
              <li class="flex items-center gap-3 px-4 py-3">
                <Face who={person} />
                <div class="grid min-w-0 flex-1 items-center gap-x-4 sm:grid-cols-[minmax(0,2fr)_1fr_1fr]">
                  <div class="grid min-w-0 justify-items-start">
                    <Link to="/people/:id" params={{ id: String(person.id) }} class={`${link} max-w-full truncate font-semibold`}>
                      <bdi>{person.name}</bdi>
                    </Link>
                    <bdi class={`${quiet} max-w-full truncate`}>{person.email}</bdi>
                  </div>
                  <span class="max-sm:text-sm">{t().roles[person.role]}</span>
                  <span class={`${quiet} max-sm:hidden`}>
                    {t().since} {month(person.from)}
                  </span>
                </div>
                <Sign state={person.state} />
                <Show when={can('people.change')}>
                  <DropdownMenu.Root placement="bottom-end" offset={4}>
                    <DropdownMenu.Trigger aria-label={t().more(person.name)} class={round}>
                      <MoreHorizontalIcon />
                    </DropdownMenu.Trigger>
                    <DropdownMenu.Content class={`${floating} min-w-44 p-1`}>
                      <DropdownMenu.Item class={row} onSelect={() => router.go('/people/:id', { params: { id: String(person.id) } })}>
                        {t().open}
                      </DropdownMenu.Item>
                      <Show when={person.id !== me()?.id}>
                        <Show
                          when={person.state === 'paused'}
                          fallback={
                            <DropdownMenu.Item class={row} onSelect={() => void change(person, 'paused')}>
                              {t().pause}
                            </DropdownMenu.Item>
                          }
                        >
                          <DropdownMenu.Item class={row} onSelect={() => void change(person, 'active')}>
                            {t().resume}
                          </DropdownMenu.Item>
                        </Show>
                        <DropdownMenu.Item class={`${row} text-danger-text`} onSelect={() => setLeaving(person)}>
                          {t().remove}
                        </DropdownMenu.Item>
                      </Show>
                    </DropdownMenu.Content>
                  </DropdownMenu.Root>
                </Show>
              </li>
            )}
          </For>
        </ul>
      </Show>
      <Ask
        open={Boolean(leaving())}
        title={t().removeAsk(leaving()?.name ?? '')}
        why={t().removeWhy}
        yes={t().remove}
        no={t().keep}
        onAnswer={(yes) => {
          const person = leaving();
          setLeaving(undefined);
          if (yes && person) void change(person, undefined);
        }}
      />
    </>
  );
}
