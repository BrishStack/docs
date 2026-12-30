import { For, Show, signal } from '@brishstack/js';
import type { ViewProps } from '@brishstack/router';
import { card, quiet, Tick } from '../look.tsx';
import { type getRoles, type Right, type Role, rights, roles, saveRoles } from '../server.ts';
import { can } from '../session.ts';
import { failed } from '../toaster.ts';
import { t } from '../words.ts';

const groups = Object.entries(Object.groupBy(rights, (right) => right.split('.')[0] as string)) as [string, Right[]][];

export function Rights(props: ViewProps<'/rights', Awaited<ReturnType<typeof getRoles>>>) {
  const [allowed, setAllowed] = signal(props.data.allowed);
  /** What the server has for sure. */
  let kept = props.data.allowed;
  const [waiting, setWaiting] = signal(0);
  const [saved, setSaved] = signal(false);
  const has = (role: Role, right: Right) => allowed()[role].includes(right);
  const some = (role: Role, list: Right[]) => {
    const count = list.filter((right) => has(role, right)).length;
    return count === list.length || (count > 0 && 'indeterminate');
  };

  /** Shows it at once, and takes it back when the server says no. */
  const change = async (role: Role, list: Right[], on: boolean) => {
    const before = allowed();
    const next = new Set(before[role]);
    for (const right of list) {
      if (on) next.add(right);
      else next.delete(right);
      // Nobody can change what they cannot see.
      const see = right.replace(/\.\w+$/, '.see') as Right;
      if (rights.includes(see)) {
        if (on) next.add(see);
        else if (right === see) for (const other of rights) if (other.split('.')[0] === right.split('.')[0]) next.delete(other);
      }
    }
    setAllowed({ ...before, [role]: rights.filter((right) => next.has(right)) });
    const sent = allowed();
    setWaiting(waiting() + 1);
    try {
      await saveRoles(sent);
      kept = sent;
      setSaved(true);
    } catch (error) {
      setAllowed(kept);
      setSaved(false);
      failed(error);
    } finally {
      setWaiting(waiting() - 1);
    }
  };
  const locked = (role: Role) => role === 'owner' || !can('roles.change');

  return (
    <>
      <div class="grid gap-2">
        <h1 class="text-3xl font-semibold">{t().rights}</h1>
        <p class="text-quiet">
          {t().rightsWhy} {t().ownerAlways}
        </p>
        <Show when={can('roles.change')}>
          <p role="status" class={`${quiet} min-h-5`}>
            {waiting() ? t().notSaved : saved() ? t().saved : ''}
          </p>
        </Show>
        <Show when={!can('roles.change')}>
          <p class="rounded-field bg-soft px-4 py-3">{t().readOnly}</p>
        </Show>
      </div>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: the keyboard has to reach it to scroll. */}
      <section aria-label={t().rights} tabindex="0" class={`${card} overflow-x-auto outline-none focus-visible:outline-2 focus-visible:outline-ring`}>
        <table class="w-full border-collapse">
          <thead>
            <tr class="border-b border-line">
              <td class="sticky start-0 z-1 bg-surface" />
              <For each={roles}>
                {(role) => (
                  <th scope="col" class="px-3 py-4 text-center font-semibold">
                    {t().roles[role]}
                    <span class={`block font-normal ${quiet}`}>{t().withRole(props.data.count[role])}</span>
                  </th>
                )}
              </For>
            </tr>
          </thead>
          <For each={groups}>
            {([group, list]) => (
              <tbody class="border-b border-line last:border-0">
                <tr class="bg-soft">
                  <th scope="rowgroup" class="sticky start-0 z-1 bg-soft px-4 py-2 text-start font-semibold">
                    {t().groups[group]}
                  </th>
                  <For each={roles}>
                    {(role) => (
                      <td class="px-3 py-2">
                        <Show when={list.length > 1}>
                          <Tick
                            aria-label={t().rightFor(t().groups[group] as string, t().roles[role])}
                            checked={some(role, list)}
                            disabled={locked(role)}
                            onCheckedChange={(on) => void change(role, list, on === true)}
                          />
                        </Show>
                      </td>
                    )}
                  </For>
                </tr>
                <For each={list}>
                  {(right) => (
                    <tr>
                      <th scope="row" class="sticky start-0 z-1 bg-surface py-2 ps-4 pe-3 text-start font-normal sm:ps-8">
                        {t().can[right]}
                      </th>
                      <For each={roles}>
                        {(role) => (
                          <td class="px-3 py-2">
                            <Tick
                              aria-label={t().rightFor(t().can[right], t().roles[role])}
                              checked={has(role, right)}
                              disabled={locked(role)}
                              onCheckedChange={(on) => void change(role, [right], on === true)}
                            />
                          </td>
                        )}
                      </For>
                    </tr>
                  )}
                </For>
              </tbody>
            )}
          </For>
        </table>
      </section>
    </>
  );
}
