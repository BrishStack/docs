import { bx } from '@brishstack/css/merge';
import { CalendarIcon, CloseIcon, FileTextIcon, MinusIcon, PlusIcon } from '@brishstack/icons/jsx';
import { For, type Renderable, Show, signal } from '@brishstack/js';
import { Calendar } from '@brishstack/primitives/calendar';
import { DatePicker } from '@brishstack/primitives/date-picker';
import { NumberInput } from '@brishstack/primitives/number-input';
import { RadioGroup } from '@brishstack/primitives/radio-group';
import { TagsInput } from '@brishstack/primitives/tags-input';
import { ToggleGroup } from '@brishstack/primitives/toggle-group';
import { useRouter, type ViewProps } from '@brishstack/router';
import { store } from '@brishstack/store';
import { button, card, Face, Field, field, floating, Group, quiet, round, strong } from '../look.tsx';
import { check, type Details, type Paper, type Person, Refused, type Role, roles, savePerson } from '../server.ts';
import { can, me, setMe } from '../session.ts';
import { failed, toaster } from '../toaster.ts';
import { Unsaved } from '../unsaved.tsx';
import { Upload } from '../upload.tsx';
import { kilobytes, t, weekdays } from '../words.ts';

export const NewPerson = (props: ViewProps<'/people/new', Details>) => (
  <>
    <h1 class="text-3xl font-semibold">{t().newPerson}</h1>
    <PersonForm details={props.data} />
  </>
);
export const OnePerson = (props: ViewProps<'/people/:id', Person>) => (
  <>
    <Named person={props.data} />
    <PersonForm details={props.data} id={props.data.id} />
  </>
);
export const MyPage = (props: ViewProps<'/me', Person>) => (
  <>
    <Named person={props.data} />
    <section class={`${card} grid gap-3 p-6`}>
      <h2 class="text-lg font-semibold">{t().youMay}</h2>
      <ul class="flex flex-wrap gap-2">
        <For each={me()?.rights ?? []}>{(right) => <li class="rounded-full bg-soft px-3 py-1 text-sm">{t().can[right]}</li>}</For>
      </ul>
    </section>
    <PersonForm details={props.data} id={props.data.id} />
  </>
);
const Named = (props: { person: Person }) => (
  <div class="flex items-center gap-4">
    <Face who={props.person} class="size-16 text-xl" />
    <div>
      <h1 class="text-3xl font-semibold">
        <bdi>{props.person.name}</bdi>
      </h1>
      <p class="text-quiet">{t().roles[props.person.role]}</p>
    </div>
  </div>
);

/** One part of the long form, with what it is for at the side. */
const Part = (props: { title: string; why: string; disabled: boolean; children: Renderable }) => (
  <section aria-label={props.title} class="grid gap-4 border-t border-line py-8 first:border-0 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-8">
    <div>
      <h2 class="text-lg font-semibold">{props.title}</h2>
      <p class={quiet}>{props.why}</p>
    </div>
    {/* Everything inside stops at once. */}
    <fieldset disabled={props.disabled} class="grid min-w-0 content-start gap-5">
      {props.children}
    </fieldset>
  </section>
);

/** The order in which the focus looks for a mistake, and where it goes. */
const places = { name: '#who-name', email: '#who-email', phone: '#who-phone', from: '#who-from input', hours: '#who-hours' };

function PersonForm(props: { details: Details | Person; id?: number }) {
  const router = useRouter();
  const plain = ({ ...details }: Details): Details => details;
  const [who, change] = store(plain(structuredClone(props.details)));
  const [saved, setSaved] = signal(JSON.stringify(plain(props.details)));
  const [problems, setProblems] = signal<Refused['problems']>({});
  const [saving, setSaving] = signal(false);
  const [loading, setLoading] = signal<string[]>([]);
  let form!: HTMLFormElement;

  const own = () => props.id === me()?.id;
  /** Their own page: people change how to reach them, and the shop decides the rest. */
  const isManager = can('people.change');
  const mayWrite = isManager || own();
  const changed = () => mayWrite && JSON.stringify(who) !== saved();
  const busy = (what: string) => (on: boolean) => setLoading([...loading().filter((other) => other !== what), ...(on ? [what] : [])]);
  const set = <Name extends keyof Details>(name: Name, value: Details[Name]) => {
    change({ [name]: value } as Partial<Details>);
    if (problems()[name]) setProblems({ ...problems(), [name]: undefined });
  };

  const show = (found: Refused['problems']) => {
    setProblems(found);
    const first = (Object.keys(places) as (keyof typeof places)[]).find((name) => found[name]);
    if (first) form.querySelector<HTMLElement>(places[first])?.focus();
    return first !== undefined;
  };
  const save = async (event: Event) => {
    event.preventDefault();
    if (saving() || loading().length) return;
    const details = JSON.parse(JSON.stringify(who)) as Details;
    if (show(check(details))) return;
    setSaving(true);
    try {
      const answer = await savePerson(props.id, details);
      setSaved(JSON.stringify(who));
      setMe(answer.me);
      toaster.add({ title: props.id ? t().saved : t().invited(answer.person.name) });
      if (props.id) router.reload();
      else router.go('/people');
    } catch (error) {
      if (!(error instanceof Refused && show(error.problems))) failed(error);
    } finally {
      setSaving(false);
    }
  };

  /** What every text field needs. */
  const text = (name: 'name' | 'email' | 'phone' | 'street' | 'town' | 'kinName' | 'kinPhone') => ({
    id: `who-${name}`,
    get value() {
      return who[name];
    },
    onInput: (event: InputEvent & { currentTarget: HTMLInputElement }) => set(name, event.currentTarget.value),
  });

  return (
    <form ref={form} novalidate onSubmit={save} class="grid gap-6">
      <Show when={!mayWrite}>
        <p class="rounded-field bg-soft px-4 py-3">{t().readOnly}</p>
      </Show>
      <div class={`${card} px-4 sm:px-6`}>
        <Part title={t().about} why={t().aboutWhy} disabled={!mayWrite}>
          <Field label={t().name} required autocomplete="name" error={problems().name} {...text('name')} />
          <div class="grid gap-5 sm:grid-cols-2">
            <Field label={t().email} required type="email" dir="ltr" autocomplete="email" error={problems().email} {...text('email')} />
            <Field label={t().phone} required type="tel" dir="ltr" autocomplete="tel" description={t().phoneWhy} error={problems().phone} {...text('phone')} />
          </div>
          <Group label={t().photo} hint={t().optional}>
            {() => (
              <div class="flex items-center gap-4">
                <Face who={who} class="size-20 text-2xl" />
                <div class="min-w-0 flex-1">
                  <Upload
                    label={t().photoPick}
                    hint={t().photoHint}
                    accept="image/png,image/jpeg,image/webp"
                    megabytes={5}
                    onDone={(_, address) => set('photo', address)}
                    onBusy={busy('photo')}
                  />
                </div>
              </div>
            )}
          </Group>
        </Part>

        <Part title={t().work} why={t().workWhy} disabled={!isManager}>
          <Group label={t().role}>
            {(ids) => (
              <RadioGroup.Root {...ids} value={who.role} onValueChange={(role) => set('role', role as Role)} class="grid gap-2 sm:grid-cols-2">
                <For each={roles}>
                  {(role) => (
                    <RadioGroup.Item
                      value={role}
                      // Nobody changes their own role, and only an owner makes another one.
                      disabled={own() || (role === 'owner' && me()?.role !== 'owner')}
                      class="flex cursor-pointer items-start gap-3 rounded-field border border-edge p-3 text-start outline-none focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-not-allowed disabled:text-quiet data-[state=checked]:border-primary data-[state=checked]:bg-soft data-[state=checked]:text-ink"
                    >
                      <span class="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full border-2 border-edge">
                        <RadioGroup.Indicator class="size-2.5 rounded-full bg-primary" />
                      </span>
                      <span class="grid">
                        <span class="font-medium">{t().roles[role]}</span>
                        <span class="text-sm">{t().roleWhy[role]}</span>
                      </span>
                    </RadioGroup.Item>
                  )}
                </For>
              </RadioGroup.Root>
            )}
          </Group>
          <div class="grid gap-5 sm:grid-cols-2">
            <Group label={t().from} error={problems().from}>
              {(ids) => (
                <DatePicker.Root value={who.from} onValueChange={(day) => set('from', day)} placement="bottom-end" offset={6}>
                  <div class="flex items-center gap-1">
                    <DatePicker.Field
                      {...ids}
                      id="who-from"
                      class={`${field} gap-0.5 [&_input]:rounded-sm [&_input]:text-center [&_input]:outline-none [&_input:focus]:bg-soft`}
                    />
                    <DatePicker.Trigger aria-label={t().calendar} class={round}>
                      <CalendarIcon />
                    </DatePicker.Trigger>
                  </div>
                  <DatePicker.Content aria-label={t().from} class={`${floating} p-3`}>
                    <DatePicker.Calendar>
                      <div class="flex items-center justify-between">
                        <Calendar.Previous aria-label={t().previousMonth} class={round}>
                          <span aria-hidden="true" class="rtl:-scale-x-100">
                            ‹
                          </span>
                        </Calendar.Previous>
                        <Calendar.Heading class="font-semibold" />
                        <Calendar.Next aria-label={t().nextMonth} class={round}>
                          <span aria-hidden="true" class="rtl:-scale-x-100">
                            ›
                          </span>
                        </Calendar.Next>
                      </div>
                      <Calendar.Grid class="text-center text-sm [&_button]:size-10 [&_button]:cursor-pointer [&_button]:rounded-full [&_button:focus-visible]:outline-2 [&_button:focus-visible]:outline-ring [&_button:hover]:bg-soft [&_button[data-outside]]:text-quiet [&_button[data-selected]]:bg-primary [&_button[data-selected]]:text-on-primary [&_button[data-today]]:underline [&_th]:font-normal [&_th]:text-quiet" />
                    </DatePicker.Calendar>
                  </DatePicker.Content>
                </DatePicker.Root>
              )}
            </Group>
            <NumberInput.Root value={who.hours} onValueChange={(hours) => set('hours', hours)} min={1} max={48}>
              <Field as={NumberInput.Input} id="who-hours" label={t().hours} error={problems().hours} />
              <div class="mt-2 flex gap-2">
                <NumberInput.Decrement aria-label={t().less} class={`${round} border border-edge`}>
                  <MinusIcon />
                </NumberInput.Decrement>
                <NumberInput.Increment aria-label={t().moreHours} class={`${round} border border-edge`}>
                  <PlusIcon />
                </NumberInput.Increment>
              </div>
            </NumberInput.Root>
          </div>
          <Group label={t().days}>
            {(ids) => (
              <ToggleGroup.Root {...ids} type="multiple" value={who.days} onValueChange={(days) => set('days', days as string[])} class="flex flex-wrap gap-2">
                <For each={weekdays()}>
                  {(day) => (
                    <ToggleGroup.Item
                      value={day.id}
                      class={bx(button, 'min-w-14 px-3 data-[state=on]:border-primary data-[state=on]:bg-primary data-[state=on]:text-on-primary')}
                    >
                      {day.short}
                    </ToggleGroup.Item>
                  )}
                </For>
              </ToggleGroup.Root>
            )}
          </Group>
          <TagsInput.Root
            value={who.skills}
            onValueChange={(skills) => set('skills', skills)}
            labels={{ remove: (skill) => t().removeSkill(skill) }}
            max={8}
            class="grid gap-2"
          >
            <Field as={TagsInput.Input} id="who-skills" label={t().skills} hint={t().optional} description={t().skillsWhy} />
            <div class="flex flex-wrap gap-2 empty:hidden">
              <TagsInput.List>
                {(skill) => (
                  <TagsInput.Item value={skill} class="flex min-h-9 items-center gap-1 rounded-full bg-soft ps-4 pe-1">
                    <bdi>{skill}</bdi>
                    <TagsInput.Remove class={bx(round, 'size-8 hover:bg-surface')}>
                      <CloseIcon class="size-4" />
                    </TagsInput.Remove>
                  </TagsInput.Item>
                )}
              </TagsInput.List>
            </div>
          </TagsInput.Root>
        </Part>

        <Show when={mayWrite}>
          <Part title={t().home} why={t().homeWhy} disabled={false}>
            <div class="grid gap-5 sm:grid-cols-[2fr_1fr]">
              <Field label={t().street} hint={t().optional} autocomplete="street-address" {...text('street')} />
              <Field label={t().town} hint={t().optional} autocomplete="address-level2" {...text('town')} />
            </div>
          </Part>
          <Part title={t().kin} why={t().kinWhy} disabled={false}>
            <div class="grid gap-5 sm:grid-cols-2">
              <Field label={t().name} hint={t().optional} autocomplete="off" {...text('kinName')} />
              <Field label={t().phone} hint={t().optional} type="tel" dir="ltr" autocomplete="off" {...text('kinPhone')} />
            </div>
          </Part>
          <Part title={t().papers} why={t().papersWhy} disabled={!isManager}>
            <Upload
              label={t().papersPick}
              hint={t().papersHint}
              accept="application/pdf,image/png,image/jpeg"
              megabytes={10}
              multiple
              onDone={({ name, size }) => set('papers', [...who.papers, { name, size }])}
              onBusy={busy('papers')}
            />
            <Papers list={who.papers} onRemove={(paper) => set('papers', who.papers.filter((other) => other !== paper))} />
          </Part>
        </Show>
      </div>
      <Show when={mayWrite}>
        {/* In sight on every part of the long form. */}
        <div class="sticky bottom-0 -mx-4 flex flex-wrap items-center justify-end gap-4 border-t border-line bg-canvas px-4 py-3">
          <p role="status" class={quiet}>
            {loading().length ? t().stillUploading : changed() ? t().notSaved : ''}
          </p>
          <button type="submit" class={strong} aria-disabled={saving() || loading().length ? 'true' : undefined}>
            {props.id ? t().save : t().invite}
          </button>
        </div>
        <Unsaved when={changed() || loading().length > 0} />
      </Show>
    </form>
  );
}

const Papers = (props: { list: Paper[]; onRemove: (paper: Paper) => void }) => (
  <ul class="grid gap-2 empty:hidden">
    <For each={props.list}>
      {(paper) => (
        <li class="flex items-center gap-3 rounded-field bg-soft ps-3">
          <FileTextIcon class="shrink-0" />
          <bdi class="min-w-0 flex-1 truncate">{paper.name}</bdi>
          <span class={quiet}>{kilobytes(paper.size)}</span>
          <button type="button" class={round} aria-label={t().removePaper(paper.name)} onClick={() => props.onRemove(paper)}>
            <CloseIcon />
          </button>
        </li>
      )}
    </For>
  </ul>
);
