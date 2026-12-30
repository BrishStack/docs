// The look of this app. The parts of `primitives` bring the behaviour, and these classes the rest.
import { bx } from '@brishstack/css/merge';
import { AlertCircleIcon, CheckIcon, ChevronDownIcon, MinusIcon } from '@brishstack/icons/jsx';
import { createUniqueId, type Renderable, Show, splitProps } from '@brishstack/js';
import type { PartProps } from '@brishstack/primitives';
import { AlertDialog } from '@brishstack/primitives/alert-dialog';
import { Avatar } from '@brishstack/primitives/avatar';
import { Checkbox, type CheckboxRootProps } from '@brishstack/primitives/checkbox';
import { Field as Primitive } from '@brishstack/primitives/field';
import { Select } from '@brishstack/primitives/select';
import type { Person, Problem } from './server.ts';
import { t } from './words.ts';

const focus = 'outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring';
export const button = `inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full border border-edge bg-surface px-5 font-medium hover:bg-soft disabled:cursor-not-allowed disabled:opacity-50 aria-disabled:opacity-50 ${focus}`;
export const strong = bx(button, 'border-transparent bg-primary text-on-primary hover:bg-primary hover:underline');
export const danger = bx(button, 'border-transparent bg-danger text-on-danger hover:bg-danger hover:underline');
export const round = `grid size-10 shrink-0 cursor-pointer place-items-center rounded-full hover:bg-soft disabled:cursor-not-allowed disabled:opacity-50 ${focus}`;
/** A line to write on, not a box. */
export const field =
  'flex min-h-11 w-full min-w-0 items-center gap-2 rounded-t-field border-0 border-b-2 border-edge bg-surface px-3 py-2 text-base outline-none focus-within:border-ring focus-visible:border-ring focus-visible:shadow-[inset_0_0_0_2px_var(--color-ring)] aria-invalid:border-danger disabled:cursor-not-allowed disabled:opacity-60';
export const card = 'rounded-field border border-line border-t-4 border-t-primary bg-surface';
export const floating = 'z-30 rounded-field border border-edge bg-surface text-ink shadow-lg outline-none';
export const row = 'flex min-h-10 cursor-pointer items-center gap-3 rounded-field px-3 outline-none focus:bg-soft data-disabled:opacity-50';
export const link = `rounded-field text-primary-text underline underline-offset-4 ${focus}`;
export const quiet = 'text-sm text-quiet';

type FieldProps = Omit<PartProps<'input'>, 'id' | 'class'> & {
  id?: string;
  label: string;
  hint?: string | undefined;
  description?: string | undefined;
  error?: Problem | undefined;
  /** For the whole field. */
  class?: string | undefined;
};

export const Wrong = (props: { id?: string; problem: Problem | undefined }) => (
  <Show when={props.problem}>
    {(problem) => (
      <span id={props.id} class="flex items-start gap-1.5 text-sm text-danger-text">
        <AlertCircleIcon class="mt-0.5 size-4 shrink-0" /> {t().problems[problem()]}
      </span>
    )}
  </Show>
);
const Hint = (props: { children?: string | undefined }) => (
  <Show when={props.children}>
    <span class="ms-2 font-normal text-quiet">{props.children}</span>
  </Show>
);

/** A label, a control, a hint and what is wrong. `as` names another control than an `input`. */
export function Field(props: FieldProps) {
  const [own, rest] = splitProps(props, ['label', 'hint', 'description', 'error', 'class', 'id', 'required']);
  return (
    <Primitive.Root
      invalid={Boolean(own.error)}
      required={Boolean(own.required)}
      controlId={own.id}
      class={bx('grid min-w-0 content-start gap-1.5', own.class)}
    >
      <Primitive.Label class="font-medium">
        {own.label}
        <Hint>{own.hint}</Hint>
      </Primitive.Label>
      <Primitive.Control class={field} {...rest} />
      <Show when={own.description}>
        <Primitive.Description class={quiet}>{own.description}</Primitive.Description>
      </Show>
      <Primitive.Error>
        <Wrong problem={own.error} />
      </Primitive.Error>
    </Primitive.Root>
  );
}

/** The same around several controls, which no single label can name. They take the two ids. */
export function Group(props: {
  label: string;
  hint?: string | undefined;
  error?: Problem | undefined;
  class?: string;
  children: (ids: { 'aria-labelledby': string; 'aria-describedby': string }) => Renderable;
}) {
  const id = createUniqueId();
  return (
    <div class={bx('grid min-w-0 content-start gap-1.5', props.class)}>
      <span id={`${id}-label`} class="font-medium">
        {props.label}
        <Hint>{props.hint}</Hint>
      </span>
      {props.children({ 'aria-labelledby': `${id}-label`, 'aria-describedby': `${id}-wrong` })}
      <span id={`${id}-wrong`} aria-live="polite">
        <Wrong problem={props.error} />
      </span>
    </div>
  );
}

export function Choice(props: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  class?: string;
}) {
  return (
    <Select.Root value={props.value} onValueChange={props.onChange} offset={4}>
      <Select.Trigger aria-label={props.label} class={bx(field, 'cursor-pointer justify-between', props.class)}>
        <Select.Value />
        <ChevronDownIcon />
      </Select.Trigger>
      <Select.Content class={`${floating} min-w-(--anchor-width) p-1`}>
        {props.options.map((option) => (
          <Select.Item value={option.value} class={`${row} data-[state=checked]:font-semibold`}>
            {option.label}
          </Select.Item>
        ))}
      </Select.Content>
    </Select.Root>
  );
}

export const Tick = (props: CheckboxRootProps) => (
  <Checkbox.Root
    {...props}
    class={`mx-auto grid size-6 cursor-pointer place-items-center rounded-field border-2 border-edge bg-surface data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-on-primary data-[state=indeterminate]:border-primary data-[state=indeterminate]:text-primary-text disabled:cursor-not-allowed disabled:opacity-60 ${focus}`}
  >
    <Checkbox.Indicator>
      <Show when={props.checked === 'indeterminate'} fallback={<CheckIcon class="size-4" />}>
        <MinusIcon class="size-4" />
      </Show>
    </Checkbox.Indicator>
  </Checkbox.Root>
);

export const Face = (props: { who: Pick<Person, 'name' | 'photo'>; class?: string }) => (
  <Avatar.Root
    class={bx('grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-soft text-sm font-semibold text-ink', props.class)}
  >
    <Avatar.Image src={props.who.photo || undefined} alt="" class="size-full object-cover" />
    <Avatar.Fallback aria-hidden="true">
      {props.who.name
        .split(' ')
        .slice(0, 2)
        .map((part) => part[0])
        .join('')}
    </Avatar.Fallback>
  </Avatar.Root>
);

const colours = { active: 'bg-success-soft text-success-text', invited: 'bg-soft text-ink', paused: 'bg-warning-soft text-warning-text' };
export const Sign = (props: { state: Person['state'] }) => (
  <span class={bx('min-w-20 rounded-full px-3 py-1 text-center text-sm whitespace-nowrap', colours[props.state])}>{t().states[props.state]}</span>
);

/** A question that must be answered. The safe answer has the focus. */
export const Ask = (props: {
  open: boolean;
  title: string;
  why: string;
  yes: string;
  no: string;
  onAnswer: (yes: boolean) => void;
}) => (
  <AlertDialog.Root open={props.open} onOpenChange={(open) => !open && props.onAnswer(false)}>
    <AlertDialog.Overlay class="fixed inset-0 z-20 bg-black/60" />
    <AlertDialog.Content class={`${card} fixed inset-0 z-20 m-auto grid h-fit w-[min(26rem,calc(100%-2rem))] gap-4 p-6 outline-none`}>
      <AlertDialog.Title class="text-xl font-semibold">{props.title}</AlertDialog.Title>
      <AlertDialog.Description class="text-quiet">{props.why}</AlertDialog.Description>
      <div class="flex flex-wrap justify-end gap-3">
        <AlertDialog.Cancel class={button}>{props.no}</AlertDialog.Cancel>
        <AlertDialog.Action class={danger} onClick={() => props.onAnswer(true)}>
          {props.yes}
        </AlertDialog.Action>
      </div>
    </AlertDialog.Content>
  </AlertDialog.Root>
);
